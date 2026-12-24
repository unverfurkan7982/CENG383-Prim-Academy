
// ==========================================
// PRIM'S ACADEMY
// Spanning tree validation utilities
// ==========================================

function analyzeTree(n, edges) {

    if (!Number.isInteger(n) || n < 1) {
        throw new Error("Invalid vertex count.");
    }

    const parent = Array.from(
        { length: n },
        (_, i) => i
    );

    const rank = Array(n).fill(0);

    let components = n;
    let hasCycle = false;
    let totalWeight = 0;


    // Find the representative of a component.
    function find(vertex) {

        if (parent[vertex] !== vertex) {
            parent[vertex] = find(parent[vertex]);
        }

        return parent[vertex];
    }


    // Merge two different components.
    function union(u, v) {

        let rootU = find(u);
        let rootV = find(v);

        if (rootU === rootV) {
            return false;
        }

        if (rank[rootU] < rank[rootV]) {

            parent[rootU] = rootV;

        } else if (rank[rootU] > rank[rootV]) {

            parent[rootV] = rootU;

        } else {

            parent[rootV] = rootU;
            rank[rootU]++;
        }

        components--;

        return true;
    }


    // Analyze every selected edge.
    for (const [u, v, weight] of edges) {

        if (
            !Number.isInteger(u) ||
            !Number.isInteger(v) ||
            u < 0 || u >= n ||
            v < 0 || v >= n ||
            !Number.isFinite(weight)
        ) {
            throw new Error("Invalid edge.");
        }

        totalWeight += weight;

        if (!union(u, v)) {
            hasCycle = true;
        }
    }


    const connected = components === 1;

    const isSpanningTree =
        connected &&
        !hasCycle &&
        edges.length === n - 1;


    return {
        vertexCount: n,
        edgeCount: edges.length,
        requiredEdges: n - 1,
        totalWeight,
        components,
        connected,
        hasCycle,
        isSpanningTree
    };
}


// Allow command-line testing with Node.js.
if (
    typeof module !== "undefined" &&
    module.exports
) {
    module.exports = { analyzeTree };
}