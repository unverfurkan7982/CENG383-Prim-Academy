
// Prim's Minimum Spanning Tree Algorithm
// Supports connected and disconnected undirected graphs.

// Load the priority queue in Node.js.
// In the browser, PriorityQueue is loaded separately.
const PrimPriorityQueue =
    typeof module !== "undefined" && module.exports
        ? require("./priorityQueue.js")
        : PriorityQueue;


// Build an adjacency list from the edge list.
function buildAdjacencyList(n, edges) {
    const adjacency = Array.from(
        { length: n },
        () => []
    );

    for (const [u, v, w] of edges) {
        adjacency[u].push({
            vertex: v,
            weight: w
        });

        adjacency[v].push({
            vertex: u,
            weight: w
        });
    }

    return adjacency;
}


// Main Prim algorithm.
function prim(n, edges, start = 0, recordSteps = false) {
    if (!Number.isInteger(n) || n < 1) {
        throw new Error("Invalid number of vertices.");
    }

    if (
        !Number.isInteger(start) ||
        start < 0 ||
        start >= n
    ) {
        throw new Error("Invalid starting vertex.");
    }

    for (const [u, v, w] of edges) {
        if (
            !Number.isInteger(u) ||
            !Number.isInteger(v) ||
            u < 0 || u >= n ||
            v < 0 || v >= n ||
            !Number.isFinite(w)
        ) {
            throw new Error("Invalid edge.");
        }
    }

    const adjacency = buildAdjacencyList(n, edges);

    const key = new Array(n).fill(Infinity);
    const parent = new Array(n).fill(-1);
    const inTree = new Array(n).fill(false);

    const pq = new PrimPriorityQueue();

    const treeEdges = [];
    const steps = [];

    let totalWeight = 0;
    let components = 0;


    // Record the current algorithm state.
    // Disabled during command-line performance tests.
    function record(type, message, currentVertex = null) {
        if (!recordSteps) {
            return;
        }

        const candidateEdges = [];

        for (const [u, v, w] of edges) {
            if (inTree[u] !== inTree[v]) {
                candidateEdges.push({
                    u: inTree[u] ? u : v,
                    v: inTree[u] ? v : u,
                    weight: w
                });
            }
        }

        steps.push({
            type,
            message,
            currentVertex,
            key: [...key],
            parent: [...parent],
            inTree: [...inTree],

            treeEdges: treeEdges.map(
                edge => ({ ...edge })
            ),

            candidateEdges,

            queue: pq.snapshot().map(entry => ({
                ...entry,
                stale:
                    inTree[entry.vertex] ||
                    entry.key !== key[entry.vertex]
            })),

            totalWeight,
            components
        });
    }


    // Run Prim on one connected component.
    function runComponent(root) {
        components++;

        key[root] = 0;
        pq.push(0, root);

        record(
            "start",
            `Start a new tree at vertex ${root}.`,
            root
        );

        while (!pq.isEmpty()) {
            const entry = pq.pop();
            const u = entry.vertex;

            // Ignore outdated priority queue entries.
            if (
                inTree[u] ||
                entry.key !== key[u]
            ) {
                record(
                    "skip",
                    `Skip stale entry (${entry.key}, ${u}).`,
                    u
                );

                continue;
            }

            // Add the selected vertex to the tree.
            inTree[u] = true;

            // The root has no parent edge.
            if (parent[u] !== -1) {
                treeEdges.push({
                    u: parent[u],
                    v: u,
                    weight: key[u]
                });

                totalWeight += key[u];
            }

            // Examine all neighbors of the new vertex.
            for (const neighbor of adjacency[u]) {
                const v = neighbor.vertex;
                const w = neighbor.weight;

                // Improve the connection to an outside vertex.
                if (!inTree[v] && w < key[v]) {
                    key[v] = w;
                    parent[v] = u;

                    // Insert the improved key.
                    // Old entries remain in the queue.
                    pq.push(w, v);
                }
            }

            record(
                "add",
                `Add vertex ${u} and update its neighbors.`,
                u
            );
        }
    }


    // Process the component containing the start vertex.
    runComponent(start);

    // Process remaining disconnected components.
    for (let v = 0; v < n; v++) {
        if (!inTree[v]) {
            runComponent(v);
        }
    }

    record(
        "finish",
        "Prim's algorithm is complete."
    );

    return {
        totalWeight,
        edgeCount: treeEdges.length,
        connected: components === 1,
        components,
        treeEdges,
        steps
    };
}


// Parse a graph in the course file format.
function parseGraph(text) {
    const tokens = text.trim().split(/\s+/).map(Number);

    const n = tokens[0];
    const m = tokens[1];

    if (
        !Number.isInteger(n) || n < 1 ||
        !Number.isInteger(m) || m < 0
    ) {
        throw new Error("Invalid graph header.");
    }

    if (tokens.length !== 2 + 3 * m) {
        throw new Error("Incorrect number of edge values.");
    }

    const edges = [];

    for (let i = 0; i < m; i++) {
        const index = 2 + i * 3;

        edges.push([
            tokens[index],
            tokens[index + 1],
            tokens[index + 2]
        ]);
    }

    return { n, edges };
}


// Format the result as required by the assignment.
function formatResult(result) {
    return (
        `weight ${result.totalWeight} ` +
        `edges ${result.edgeCount} ` +
        `connected ${result.connected ? "yes" : "no"}`
    );
}


// Node.js exports and command-line execution.
if (
    typeof module !== "undefined" &&
    module.exports
) {
    module.exports = {
        prim,
        buildAdjacencyList,
        parseGraph,
        formatResult
    };

    if (require.main === module) {
        const fs = require("node:fs");
        const filename = process.argv[2];

        if (!filename) {
            console.error(
                "Usage: node prim.js <graph-file>"
            );

            process.exitCode = 1;
        } else {
            try {
                const text = fs.readFileSync(
                    filename,
                    "utf8"
                );

                const { n, edges } = parseGraph(text);

                const result = prim(n, edges, 0, false);

                console.log(formatResult(result));

            } catch (error) {
                console.error("Error: " + error.message);
                process.exitCode = 1;
            }
        }
    }
}