
const assert = require("node:assert/strict");

const { analyzeTree } = require("../treeUtils.js");

let passed = 0;

function test(name, callback) {

    callback();

    console.log(`PASS: ${name}`);

    passed++;
}


// Test 1: Valid minimum spanning tree.
test("Valid minimum spanning tree", () => {

    const result = analyzeTree(4, [
        [0, 2, 2],
        [1, 2, 1],
        [2, 3, 3]
    ]);

    assert.equal(result.isSpanningTree, true);
    assert.equal(result.totalWeight, 6);
    assert.equal(result.hasCycle, false);
});


// Test 2: Valid but more expensive spanning tree.
test("Valid non-minimum spanning tree", () => {

    const result = analyzeTree(4, [
        [0, 1, 4],
        [1, 3, 5],
        [2, 3, 3]
    ]);

    assert.equal(result.isSpanningTree, true);
    assert.equal(result.totalWeight, 12);
});


// Test 3: A disconnected graph.
test("Disconnected graph", () => {

    const result = analyzeTree(4, [
        [0, 1, 4],
        [2, 3, 3]
    ]);

    assert.equal(result.connected, false);
    assert.equal(result.components, 2);
    assert.equal(result.isSpanningTree, false);
});


// Test 4: Three edges but a cycle.
test("Cycle with an isolated vertex", () => {

    const result = analyzeTree(4, [
        [0, 1, 4],
        [0, 2, 2],
        [1, 2, 1]
    ]);

    assert.equal(result.edgeCount, 3);
    assert.equal(result.hasCycle, true);
    assert.equal(result.connected, false);
    assert.equal(result.isSpanningTree, false);
});


// Test 5: Connected graph with a cycle.
test("Connected graph containing a cycle", () => {

    const result = analyzeTree(4, [
        [0, 1, 4],
        [0, 2, 2],
        [1, 2, 1],
        [2, 3, 3]
    ]);

    assert.equal(result.connected, true);
    assert.equal(result.hasCycle, true);
    assert.equal(result.isSpanningTree, false);
});


// Test 6: No selected edges.
test("Empty edge selection", () => {

    const result = analyzeTree(4, []);

    assert.equal(result.components, 4);
    assert.equal(result.totalWeight, 0);
    assert.equal(result.isSpanningTree, false);
});


// Test 7: Single vertex.
test("Single vertex spanning tree", () => {

    const result = analyzeTree(1, []);

    assert.equal(result.connected, true);
    assert.equal(result.isSpanningTree, true);
});


// Test 8: Negative and zero weights.
test("Negative and zero weights", () => {

    const result = analyzeTree(3, [
        [0, 1, -2],
        [1, 2, 0]
    ]);

    assert.equal(result.isSpanningTree, true);
    assert.equal(result.totalWeight, -2);
});


// Test 9: Invalid vertex.
test("Invalid vertex rejected", () => {

    assert.throws(() => {

        analyzeTree(4, [
            [0, 5, 2]
        ]);
    });
});


console.log(
    `\nAll ${passed} spanning tree tests passed.`
);