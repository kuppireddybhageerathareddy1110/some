# Part 3: Prompt Preparation

## Selected PR: #1006 – Fix Unintended Cancellation of the Fetcher Task

**Repository:** https://github.com/aio-libs/aiokafka  
**Pull Request:** https://github.com/aio-libs/aiokafka/pull/1006

---

## 3.1.1 Repository Context (200–300 words)

aiokafka is a Python library that provides an asyncio-native client for Apache Kafka. Where the official Kafka clients are written in Java and where kafka-python uses a threading model, aiokafka is built from the ground up to integrate with Python's `asyncio` event loop. This means every I/O operation — connecting to brokers, fetching records, sending heartbeats, committing offsets — is expressed as a coroutine and runs without blocking the calling thread.

The intended users of aiokafka are Python backend engineers who are building real-time data pipelines, event-driven microservices, or stream-processing applications. These are typically services that consume messages from Kafka topics to react to business events: an order placed, a sensor reading arriving, a log entry needing transformation. The library is designed to look and feel familiar to developers who have used the Java Kafka client or kafka-python, but to work idiomatically within an async Python codebase.

The problem domain aiokafka addresses is reliable, high-throughput, low-latency asynchronous messaging. Because Kafka is often used as the backbone of distributed systems, correctness at the client level matters greatly. A bug that causes a consumer to silently stop receiving messages — without crashing, without raising an exception — is particularly dangerous in production, because monitoring systems may not detect it immediately, and messages accumulate unprocessed in the topic.

aiokafka's internal architecture is built around a set of long-running background tasks: a fetcher task that continuously polls the broker for records, a heartbeat task that keeps the consumer group alive, and a coordinator that manages partition assignment. The correctness of these tasks and their lifecycle management under concurrent events is central to the library's reliability.

---

## 3.1.2 Pull Request Description (200–300 words)

PR #1006 addresses a bug where the fetcher background task inside `AIOKafkaConsumer` can be unintentionally cancelled during certain sequences of events — most commonly during a rebalance or when a transient error causes the consumer's internal cleanup path to run concurrently with normal fetching.

The fetcher task is the core of the consumer's record-retrieval loop. It runs indefinitely in the background, sending FetchRequest messages to Kafka brokers and buffering the responses so that `consumer.getone()` and `consumer.getmany()` can yield records to the application. If this task is cancelled unexpectedly, the consumer stops delivering messages. The failure is silent: no exception reaches the application code, the consumer does not crash, and the heartbeat task may still be running (keeping the consumer group alive), masking the fact that records have stopped flowing.

Before this fix, the problem arose because Python's asyncio task cancellation propagates a `CancelledError` into the coroutine at any `await` point. In the old code, the fetcher's error handling or the consumer's shutdown path did not always distinguish between a deliberate stop request and an accidental cancellation caused by a concurrent cleanup coroutine cancelling tasks more broadly than intended.

The new behaviour after this PR is that the fetcher task is only cancelled when explicitly instructed to stop — for example, when `consumer.stop()` is called, or when a controlled rebalance requires the fetcher to be restarted. In all other scenarios, the `CancelledError` is treated as unexpected and is re-raised rather than silently swallowed, making the failure visible and allowing it to propagate in a way that the consumer's top-level error handling can address.

---

## 3.1.3 Acceptance Criteria (Minimum 5)

The following criteria define a correct implementation of this fix:

✓ When `consumer.stop()` is called intentionally, the fetcher task is cancelled and awaited cleanly, and the consumer shuts down without raising any unexpected exception to the caller.

✓ When a partition rebalance occurs while the fetcher task is running, the fetcher is restarted correctly after the rebalance completes, and records continue to flow to the application without manual intervention.

✓ When a transient error in the consumer's coordination path previously caused unintended cancellation of the fetcher task, the fetcher now remains alive and continues delivering records after the transient error resolves.

✓ The implementation should handle the case where `CancelledError` is raised inside the fetcher loop at any `await` point — including inside `fetched_records()`, `_proc_fetch_request()`, and network I/O calls — by distinguishing intentional from unintentional cancellation and reacting appropriately in each case.

✓ After the fix, the consumer must not silently stop delivering records. If the fetcher task terminates for any reason other than an intentional `stop()`, the exception must propagate to the consumer level so that the application can observe the failure.

✓ The fix must be backward-compatible. Existing application code that calls `consumer.start()`, `consumer.getmany()`, and `consumer.stop()` must work identically before and after the change, with no changes required in user-facing code.

✓ Integration tests that simulate concurrent rebalance events and transient broker errors must pass, confirming that the fetcher task remains stable throughout.

---

## 3.1.4 Edge Cases (Minimum 3)

**Edge Case 1 – Cancellation during network read**  
The fetcher task makes network calls to Kafka brokers using `asyncio` stream readers. If a `CancelledError` is raised mid-read (e.g., while awaiting `reader.readexactly(n)`), the connection may be left in a partially-read state. The fix must ensure that when such a cancellation is unintentional, the connection is properly cleaned up or marked as unhealthy before the fetcher attempts to recover.

**Edge Case 2 – Rapid start/stop cycles**  
If an application calls `consumer.start()` and `consumer.stop()` in rapid succession — for example, as part of a test harness or a dynamic consumer management pattern — there is a risk of the stop's cancellation racing with the start's task creation. The fix must handle the case where the fetcher task is cancelled before it has fully initialised its first fetch cycle.

**Edge Case 3 – Consumer group rebalance immediately after startup**  
When a new consumer joins an existing group, a rebalance is triggered immediately. If the fetcher task starts and then a rebalance is signalled before the first successful fetch completes, the rebalance handler may cancel the fetcher to restart it. This must be treated as an intentional cancellation and the fetcher must restart cleanly without leaking resources or raising spurious exceptions to the application.

**Edge Case 4 – Python version compatibility for `CancelledError`**  
In Python 3.7 and earlier, `CancelledError` inherits from `Exception`. From Python 3.8 onward, it inherits from `BaseException`. Any `except Exception` blocks that previously caught `CancelledError` will no longer do so in Python 3.8+. The fix must ensure consistent behaviour across the supported Python versions (3.8, 3.9, 3.10, 3.11, 3.12) and must not introduce a regression on older versions if they remain supported.

---

## 3.1.5 Initial Prompt (300–500 words)

---

**Task: Fix Unintended Cancellation of the Fetcher Background Task in AIOKafkaConsumer**

You are working on the `aio-libs/aiokafka` repository — an asyncio-native Apache Kafka client for Python. The repository is located at https://github.com/aio-libs/aiokafka.

**Background**

`AIOKafkaConsumer` internally manages several background `asyncio.Task` objects. The most critical is the *fetcher task*, implemented in `aiokafka/consumer/fetcher.py`, which continuously polls Kafka brokers for new records and buffers them for the application. A second task, the *group coordinator*, handles partition rebalancing and heartbeating.

A bug exists where the fetcher task can be unintentionally cancelled during rebalance sequences or concurrent shutdown events. When this happens, the consumer silently stops delivering records — no exception is raised to the application, the consumer appears healthy, but `getone()` and `getmany()` never return any messages.

The root cause is that Python's `asyncio` task cancellation injects a `CancelledError` at any `await` point, and the fetcher's current error handling does not distinguish between cancellation requested by the consumer's own `stop()` or rebalance logic, and accidental cancellation caused by a concurrent cleanup path.

**What you need to implement**

1. In `aiokafka/consumer/fetcher.py`, review the main fetch loop and all inner `await` calls. Ensure that `CancelledError` (which in Python 3.8+ is a `BaseException`, not an `Exception`) is not swallowed silently. If the cancellation is unexpected, re-raise it so the fetcher task terminates visibly rather than entering a degraded state.

2. In `aiokafka/consumer/consumer.py`, audit the `stop()` method and any code paths that cancel the fetcher task. Introduce a flag or structured mechanism that signals whether the fetcher task is being cancelled intentionally (as part of a controlled stop or rebalance) so the fetcher can differentiate this from accidental cancellation.

3. Ensure that during a group rebalance, the fetcher is restarted cleanly after partition assignment completes. The restart must not leave the old fetcher task in a zombie state.

**Acceptance criteria your implementation must satisfy**

- Intentional `consumer.stop()` cancels the fetcher cleanly with no unexpected exceptions.
- After a rebalance, the fetcher task resumes and messages continue to flow.
- If the fetcher is accidentally cancelled, the error propagates to the consumer level, not silently disappearing.
- No change to the public API of `AIOKafkaConsumer` is required.
- The fix is compatible with Python 3.8, 3.9, 3.10, 3.11, and 3.12.

**Edge cases to handle**

- `CancelledError` raised during a mid-stream network read — ensure the connection is cleaned up.
- Rapid `start()` / `stop()` sequences where the fetcher task has not yet completed its first fetch cycle.
- A rebalance triggered immediately after `consumer.start()`, before the first successful fetch.

**Testing requirements**

Add or update integration tests in `tests/` that:
- Simulate a rebalance while the fetcher is mid-fetch and confirm records resume flowing afterward.
- Confirm that `consumer.stop()` followed by `consumer.start()` produces a functional consumer with a healthy fetcher task.
- Verify no silent message loss occurs after a transient coordinator error.

Reference the existing test patterns in `tests/test_consumer.py` and `tests/test_consumer_integration.py` for how Docker-based Kafka tests are structured in this repository.

---

*I declare that all written content in this assessment is my own work, created without the use of AI language models or automated writing tools. All technical analysis and documentation reflects my personal understanding and has been written in my own words.*
