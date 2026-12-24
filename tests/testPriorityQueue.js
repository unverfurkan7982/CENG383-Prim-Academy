
const assert = require("node:assert/strict");
const PriorityQueue = require("../priorityQueue.js");

let passed = 0;

function test(name, callback) {
    callback();
    passed++;
    console.log("PASS: " + name);
}

// Test 1: Empty queue
test("Empty queue", () => {
    const pq = new PriorityQueue();

    assert.equal(pq.isEmpty(), true);
    assert.equal(pq.size(), 0);
    assert.equal(pq.pop(), null);
    assert.equal(pq.peek(), null);
});

// Test 2: Single entry
test("Single entry", () => {
    const pq = new PriorityQueue();

    pq.push(5, 0);

    assert.equal(pq.size(), 1);
    assert.deepEqual(pq.pop(), {
        key: 5,
        vertex: 0
    });
    assert.equal(pq.isEmpty(), true);
});

// Test 3: Minimum extraction order
test("Correct extraction order", () => {
    const pq = new PriorityQueue();

    pq.push(7, 0);
    pq.push(2, 1);
    pq.push(5, 2);
    pq.push(4, 3);
    pq.push(9, 4);

    const result = [];

    while (!pq.isEmpty()) {
        result.push(pq.pop().key);
    }

    assert.deepEqual(result, [2, 4, 5, 7, 9]);
});

// Test 4: Equal keys
test("Equal keys", () => {
    const pq = new PriorityQueue();

    pq.push(3, 2);
    pq.push(3, 0);
    pq.push(3, 1);

    assert.equal(pq.pop().vertex, 0);
    assert.equal(pq.pop().vertex, 1);
    assert.equal(pq.pop().vertex, 2);
});

// Test 5: Negative and zero keys
test("Negative and zero keys", () => {
    const pq = new PriorityQueue();

    pq.push(0, 0);
    pq.push(-5, 1);
    pq.push(3, 2);
    pq.push(-2, 3);

    assert.equal(pq.pop().key, -5);
    assert.equal(pq.pop().key, -2);
    assert.equal(pq.pop().key, 0);
    assert.equal(pq.pop().key, 3);
});

// Test 6: Repeated vertex entries
test("Repeated vertex entries", () => {
    const pq = new PriorityQueue();

    pq.push(10, 1);
    pq.push(4, 1);
    pq.push(2, 1);

    assert.equal(pq.pop().key, 2);
    assert.equal(pq.pop().key, 4);
    assert.equal(pq.pop().key, 10);
});

// Test 7: Peek does not remove entries
test("Peek operation", () => {
    const pq = new PriorityQueue();

    pq.push(8, 0);
    pq.push(3, 1);

    assert.equal(pq.peek().key, 3);
    assert.equal(pq.size(), 2);
});

// Test 8: Snapshot independence
test("Snapshot independence", () => {
    const pq = new PriorityQueue();

    pq.push(5, 0);

    const snapshot = pq.snapshot();

    snapshot[0].key = 100;
    snapshot.push({ key: 1, vertex: 1 });

    assert.equal(pq.peek().key, 5);
    assert.equal(pq.size(), 1);
});

console.log("");
console.log("All " + passed + " priority queue tests passed.");