/**
 * RequestQueue.js - Backend Request Queue with Priority & Rate Limiting
 * ─────────────────────────────────────────────────────────────────────────────
 * 
 * Handles:
 * - Request queuing for AI API calls
 * - Priority-based execution (urgent > normal > background)
 * - Exponential backoff for retries
 * - Concurrency limiting (default: 10 concurrent)
 * - Request timeout handling
 * - Metrics and monitoring
 * 
 * Usage:
 *   const queue = new RequestQueue({ maxConcurrent: 10 });
 *   queue.enqueue(async () => callAI(...), { priority: 'high' });
 */

class RequestQueue {
  constructor(options = {}) {
    this.maxConcurrent = options.maxConcurrent || 10;
    this.timeout = options.timeout || 30000; // 30s
    this.maxRetries = options.maxRetries || 3;
    this.baseBackoffMs = options.baseBackoffMs || 500;
    
    this.queue = [];
    this.active = new Set();
    this.metrics = {
      totalEnqueued: 0,
      totalCompleted: 0,
      totalFailed: 0,
      totalRetried: 0,
      averageLatencyMs: 0,
    };
  }

  /**
   * Enqueue a request function
   * 
   * @param {Function} fn - Async function to execute
   * @param {Object} options
   * @param {string} options.priority - 'high', 'normal', 'low' (default: normal)
   * @param {string} options.userId - For logging/tracking
   * @param {number} options.timeoutMs - Override global timeout
   * @returns {Promise} Resolves when request completes
   */
  enqueue(fn, options = {}) {
    const {
      priority = 'normal',
      userId = 'unknown',
      timeoutMs = this.timeout,
    } = options;

    return new Promise((resolve, reject) => {
      const request = {
        fn,
        priority: this.priorityToNumber(priority),
        userId,
        timeoutMs,
        resolve,
        reject,
        enqueuedAt: Date.now(),
        attempts: 0,
      };

      this.queue.push(request);
      this.metrics.totalEnqueued++;

      // Sort by priority (higher number = higher priority)
      this.queue.sort((a, b) => b.priority - a.priority);

      this.processNext();
    });
  }

  /**
   * Process next request in queue
   */
  async processNext() {
    if (this.queue.length === 0 || this.active.size >= this.maxConcurrent) {
      return;
    }

    const request = this.queue.shift();
    const requestId = `${request.userId}-${Date.now()}`;

    this.active.add(requestId);

    try {
      const startTime = Date.now();
      const result = await this.executeWithTimeout(request.fn, request.timeoutMs, request);
      const latencyMs = Date.now() - startTime;

      // Update metrics
      this.metrics.totalCompleted++;
      this.updateAverageLatency(latencyMs);

      console.log(`[RequestQueue] ✅ ${requestId} completed in ${latencyMs}ms`);
      request.resolve(result);
    } catch (error) {
      // Retry logic
      request.attempts++;

      if (request.attempts < this.maxRetries) {
        const backoffMs = this.baseBackoffMs * Math.pow(2, request.attempts - 1);
        console.warn(
          `[RequestQueue] ⚠️ ${requestId} failed (attempt ${request.attempts}/${this.maxRetries}), retrying in ${backoffMs}ms:`,
          error.message
        );

        this.metrics.totalRetried++;

        // Re-enqueue with delay
        setTimeout(() => {
          this.queue.unshift(request);
          this.processNext();
        }, backoffMs);
      } else {
        console.error(`[RequestQueue] ❌ ${requestId} failed after ${this.maxRetries} attempts:`, error.message);
        this.metrics.totalFailed++;
        request.reject(error);
      }
    } finally {
      this.active.delete(requestId);
      // Process next request
      this.processNext();
    }
  }

  /**
   * Execute function with timeout
   */
  executeWithTimeout(fn, timeoutMs, request) {
    return Promise.race([
      fn(),
      new Promise((_, reject) =>
        setTimeout(
          () => reject(new Error(`Request timeout after ${timeoutMs / 1000}s`)),
          timeoutMs
        )
      ),
    ]);
  }

  /**
   * Convert priority string to number
   */
  priorityToNumber(priority) {
    const map = { low: 1, normal: 2, high: 3 };
    return map[priority] || 2;
  }

  /**
   * Update average latency metric
   */
  updateAverageLatency(latencyMs) {
    const total = this.metrics.totalCompleted;
    this.metrics.averageLatencyMs =
      (this.metrics.averageLatencyMs * (total - 1) + latencyMs) / total;
  }

  /**
   * Get queue status
   */
  getStatus() {
    return {
      queueSize: this.queue.length,
      activeRequests: this.active.size,
      metrics: this.metrics,
      canAccept: this.queue.length < 100, // Hard limit
    };
  }

  /**
   * Clear queue (for testing/cleanup)
   */
  clear() {
    this.queue = [];
    console.log('[RequestQueue] Queue cleared');
  }
}

// Export as singleton for backend
let instance = null;

export function getRequestQueue(options = {}) {
  if (!instance) {
    instance = new RequestQueue(options);
    console.log('[RequestQueue] Initialized with maxConcurrent =', options.maxConcurrent || 10);
  }
  return instance;
}

export { RequestQueue };
