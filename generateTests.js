
const fs = require("node:fs");
const path = require("node:path");

const testDirectory = path.join(__dirname, "tests");

fs.mkdirSync(testDirectory, { recursive: true });

// Save a graph in the required course format.
function saveGraph(name, n, edges) {
    const lines = [`${n} ${edges.length}`];

    for (const [u, v, w] of edges) {
        lines.push(`${u} ${v} ${w}`);
    }

    fs.writeFileSync(
        path.join(testDirectory, `${name}.txt`),
        lines.join("\n") + "\n"
    );

    console.log(
        `${name}: ${n} vertices, ${edges.length} edges`
    );
}


// T1 - Campus graph
saveGraph("T1", 7, [
    [0, 1, 4],
    [0, 2, 3],
    [1, 2, 5],
    [1, 3, 6],
    [2, 4, 7],
    [3, 4, 2],
    [3, 5, 9],
    [4, 5, 8],
    [4, 6, 10],
    [5, 6, 1],
    [1, 4, 11]
]);


// T2 - Graph W
saveGraph("T2", 5, [
    [0, 1, 2],
    [0, 2, 6],
    [1, 2, 3],
    [1, 3, 8],
    [2, 3, 5],
    [2, 4, 7],
    [3, 4, 9]
]);


// T3 - Graph H
// Contains many stale priority queue entries.
saveGraph("T3", 10, [
    [0, 1, 7],
    [0, 2, 4],
    [0, 3, 9],
    [1, 3, 3],
    [2, 3, 6],
    [1, 4, 12],
    [3, 4, 5],
    [3, 5, 8],
    [2, 5, 13],
    [4, 6, 10],
    [5, 6, 2],
    [4, 7, 14],
    [6, 7, 11],
    [6, 8, 15],
    [5, 8, 16],
    [7, 9, 1],
    [8, 9, 17],
    [6, 9, 18]
]);


// T4 - Equal weights
saveGraph("T4", 5, [
    [0, 1, 9],
    [0, 2, 5],
    [0, 3, 2],
    [1, 3, 6],
    [1, 4, 5],
    [2, 3, 4],
    [2, 4, 5],
    [3, 4, 4]
]);


// T5 - Single vertex
saveGraph("T5", 1, []);


// T6 - Two disconnected components
saveGraph("T6", 6, [
    [0, 1, 3],
    [1, 2, 1],
    [0, 2, 2],
    [3, 4, 4],
    [4, 5, 6],
    [3, 5, 5]
]);


// T7 - All weights equal
saveGraph("T7", 4, [
    [0, 1, 1],
    [1, 2, 1],
    [2, 3, 1],
    [3, 0, 1],
    [0, 2, 1]
]);


// T8 - Negative and zero weights
saveGraph("T8", 4, [
    [0, 1, -2],
    [1, 2, 3],
    [2, 3, -1],
    [0, 3, 4],
    [0, 2, 0]
]);


// Generate large graphs using the assignment formula.
function generateGraph(n, steps, M) {
    const edges = [];

    for (let i = 0; i < n; i++) {
        for (const d of steps) {
            const j = i + d;

            if (j < n) {
                const w = ((i + 1) * (j + 3)) % M + 1;

                edges.push([i, j, w]);
            }
        }
    }

    return edges;
}


// T9 - Medium generated graph
const edgesT9 = generateGraph(
    1000,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    101
);

if (edgesT9.length !== 9945) {
    throw new Error("Incorrect T9 edge count.");
}

saveGraph("T9", 1000, edgesT9);


// T10 - Large performance test
const edgesT10 = generateGraph(
    100000,
    [1, 7],
    1009
);

if (edgesT10.length !== 199992) {
    throw new Error("Incorrect T10 edge count.");
}

saveGraph("T10", 100000, edgesT10);


// T11 - Custom test: isolated vertices
saveGraph("T11", 4, []);


// T12 - Custom test: repeated key improvements
saveGraph("T12", 4, [
    [0, 1, 10],
    [0, 2, 2],
    [0, 3, 20],
    [2, 1, 3],
    [2, 3, 8],
    [1, 3, 1]
]);

console.log("\nAll 12 test graph files generated.");