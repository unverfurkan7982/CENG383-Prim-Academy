
// ==========================================
// PRIM'S ACADEMY
// Interactive lesson content
// ==========================================

const lessons = [

    // STAGE 1 - GRAPHS

    {
        id: 0,
        title: "Introduction to Graphs",
        subtitle: "Understanding vertices and edges",

        description:
            "Before learning Prim's algorithm, " +
            "we need to understand how networks " +
            "can be represented as graphs.",

        content: `
            <section class="panel">

                <h2>Imagine four cities</h2>

                <p>
                    Imagine that four cities are connected
                    by roads. We want to study how these
                    cities are connected without worrying
                    about their actual geographical locations.
                </p>

                <div class="graph-container"
                     id="lesson-graph"></div>

                <div class="graph-status"
                     id="lesson-graph-status"
                     aria-live="polite">

                    Click any city or road to explore it.

                </div>

                <p>
                    We can simplify this road network by
                    representing cities as points and roads
                    as lines connecting those points.
                </p>

                <p>
                    This mathematical representation
                    is called a <strong>graph</strong>.
                </p>

            </section>

            <div class="concept-grid">

                <article class="content-card">

                    <span class="concept-tag">VERTEX</span>

                    <h3>What is a vertex?</h3>

                    <p>
                        A vertex (also called a node)
                        represents an object in a network,
                        such as a city, building or computer.
                    </p>

                </article>

                <article class="content-card">

                    <span class="concept-tag">EDGE</span>

                    <h3>What is an edge?</h3>

                    <p>
                        An edge represents a connection
                        between two vertices, such as
                        a road or a cable.
                    </p>

                </article>

            </div>

            <section class="panel">

                <h2>Understanding graph notation</h2>

                <div class="formula-box">
                    G = (V, E)
                </div>

                <p>
                    <strong>V</strong> is the set of vertices.
                    <strong>E</strong> is the set of edges.
                </p>

                <p>
                    In our example:
                </p>

                <div class="formula-box">
                    V = {A, B, C, D}<br>
                    E = {AB, AC, BC, BD, CD}
                </div>

                <p>
                    This graph contains four vertices
                    and five edges.
                </p>

                <h3>Undirected graphs</h3>

                <p>
                    If a road allows travel in both
                    directions, its edge is undirected.
                    The edge AB is the same as BA.
                </p>

                <h3>Connected graphs</h3>

                <p>
                    A graph is connected if every vertex
                    can reach every other vertex through
                    some sequence of edges.
                </p>

                <p>
                    Our example is connected because
                    you can travel between any two cities.
                </p>

            </section>
        `,

        graph: {
            n: 4,

            edges: [
                [0, 1, 1],
                [0, 2, 1],
                [1, 2, 1],
                [1, 3, 1],
                [2, 3, 1]
            ],

            positions: [
                { x: 100, y: 200, label: "A" },
                { x: 350, y: 65, label: "B" },
                { x: 350, y: 335, label: "C" },
                { x: 600, y: 200, label: "D" }
            ],

            showWeights: false
        },

        questions: [
            {
                question:
                    "How many vertices are in the example graph?",

                options: [
                    "3 vertices",
                    "4 vertices",
                    "5 vertices"
                ],

                correct: 1,

                explanation:
                    "The graph contains four cities: " +
                    "A, B, C and D. Each city is a vertex."
            },

            {
                question:
                    "What does an edge represent in our example?",

                options: [
                    "A city",
                    "A road connecting two cities",
                    "The number of cities"
                ],

                correct: 1,

                explanation:
                    "An edge represents a connection " +
                    "between two vertices. In this example, " +
                    "it represents a road."
            },

            {
                question:
                    "Why is our example graph connected?",

                options: [
                    "Every edge has the same length.",
                    "Every vertex has exactly two edges.",
                    "Every city can reach every other city."
                ],

                correct: 2,

                explanation:
                    "A graph is connected when there is " +
                    "a path between every pair of vertices."
            }
        ]
    }
];


// ==========================================
// STAGE 2 - WEIGHTS AND SPANNING TREES
// ==========================================

lessons.push({

    id: 1,

    title: "Weights and Spanning Trees",

    subtitle: "Connecting a weighted network",

    description:
        "Learn how costs are represented in graphs " +
        "and construct your own spanning tree.",

    activity: "spanning-tree",

    content: `

        <section class="panel">

            <h2>What is a weighted graph?</h2>

            <p>
                In the previous lesson, we represented
                cities as vertices and roads as edges.
                However, building different roads may
                require different amounts of money.
            </p>

            <p>
                A numerical value assigned to an edge
                is called its <strong>weight</strong>.
                A graph containing edge weights is
                called a weighted graph.
            </p>

            <p>
                Weights can represent construction costs,
                distances, travel times or other quantities.
            </p>

            <div class="formula-box">
                Total cost = Sum of selected edge weights
            </div>

        </section>


        <div class="concept-grid">

            <article class="content-card">

                <span class="concept-tag">
                    CONNECTIVITY
                </span>

                <h3>Connected network</h3>

                <p>
                    Every vertex can reach every other
                    vertex through a sequence of edges.
                </p>

            </article>


            <article class="content-card">

                <span class="concept-tag">
                    CYCLE
                </span>

                <h3>What is a cycle?</h3>

                <p>
                    A cycle is a closed path that returns
                    to its starting vertex without
                    repeating other vertices.
                </p>

                <p>
                    For example: A → B → C → A.
                </p>

            </article>

        </div>


        <section class="panel">

            <h2>What is a spanning tree?</h2>

            <p>
                A spanning tree is a subgraph that
                includes every vertex of the original
                connected graph, connects all vertices
                and contains no cycles.
            </p>

            <div class="formula-box">
                Number of tree edges = n - 1
            </div>

            <p>
                Here, n represents the number of vertices.
            </p>

            <p>
                For example, a spanning tree containing
                four vertices must contain exactly
                three edges.
            </p>

            <div class="info-box">

                <strong>Important</strong>

                <p>
                    Having n - 1 edges alone does not
                    guarantee that a graph is a spanning
                    tree. All vertices must also be
                    connected.
                </p>

            </div>

        </section>


        <section class="panel">

            <div class="lesson-meta">
                INTERACTIVE ACTIVITY
            </div>

            <h2>Build your own spanning tree</h2>

            <p>
                Click the roads to select or deselect them.
                Connect all four cities without creating
                a cycle.
            </p>

            <p>
                Do not worry about minimizing the cost yet.
                Any valid spanning tree is acceptable.
            </p>

            <div class="graph-container"
                 id="lesson-graph"></div>


            <div class="graph-legend">

                <span class="legend-item">

                    <span class="legend-dot
                                 legend-selected"></span>

                    Selected road

                </span>

                <span class="legend-item">

                    <span class="legend-dot
                                 legend-default"></span>

                    Unselected road

                </span>

            </div>


            <div class="activity-stats">

                <div class="activity-stat">

                    <span>Selected edges</span>

                    <strong id="tree-edge-count">
                        0 / 3
                    </strong>

                </div>


                <div class="activity-stat">

                    <span>Total cost</span>

                    <strong id="tree-cost">0</strong>

                </div>


                <div class="activity-stat">

                    <span>Connected groups</span>

                    <strong id="tree-components">
                        4
                    </strong>

                </div>


                <div class="activity-stat">

                    <span>Cycle detected</span>

                    <strong id="tree-cycle">
                        No
                    </strong>

                </div>

            </div>


            <div class="graph-status"
                 id="lesson-graph-status"
                 aria-live="polite">

                Select roads to connect the cities.

            </div>


            <div class="graph-controls">

                <button class="btn btn-secondary"
                        id="tree-reset">

                    Reset Selection

                </button>

            </div>

        </section>


        <section class="panel">

            <h2>Are all spanning trees equally good?</h2>

            <p>
                A graph may have several different
                spanning trees.
            </p>

            <p>
                Although they all connect the same
                vertices using the same number of edges,
                their total weights can be different.
            </p>

            <p>
                In the next lesson, we will learn how
                to find a spanning tree with the
                smallest possible total weight.
            </p>

        </section>

    `,

    graph: {

        n: 4,

        edges: [
            [0, 1, 4],
            [0, 2, 2],
            [1, 2, 1],
            [1, 3, 5],
            [2, 3, 3]
        ],

        positions: [
            { x: 100, y: 200, label: "A" },
            { x: 350, y: 65, label: "B" },
            { x: 350, y: 335, label: "C" },
            { x: 600, y: 200, label: "D" }
        ],

        showWeights: true
    },

    questions: [

        {
            question:
                "What does an edge weight represent?",

            options: [
                "A numerical value such as cost or distance",
                "The number of vertices in the graph",
                "The name of a vertex"
            ],

            correct: 0,

            explanation:
                "An edge weight represents a numerical " +
                "quantity associated with a connection."
        },

        {
            question:
                "How many edges must a spanning tree " +
                "with seven vertices contain?",

            options: [
                "5 edges",
                "6 edges",
                "7 edges"
            ],

            correct: 1,

            explanation:
                "A spanning tree has n - 1 edges. " +
                "Therefore, 7 - 1 = 6 edges."
        },

        {
            question:
                "Which statement describes a spanning tree?",

            options: [
                "It must contain every original edge.",
                "It must contain at least one cycle.",
                "It connects all vertices without cycles."
            ],

            correct: 2,

            explanation:
                "A spanning tree includes every vertex, " +
                "is connected and contains no cycles."
        },

        {
            question:
                "Do all spanning trees of a weighted " +
                "graph have the same total weight?",

            options: [
                "Yes, always.",
                "No, their total weights can be different.",
                "Only when they contain cycles."
            ],

            correct: 1,

            explanation:
                "Different spanning trees can contain " +
                "different edges and therefore have " +
                "different total weights."
        }

    ]

});

// STAGE 3 - THE MST PROBLEM
lessons.push({
    id: 2,
    title: "The MST Problem",
    description: "Compare spanning trees and find the cheapest connected network.",
    activity: "minimum-spanning-tree",
    content: `
        <section class="panel">
            <h2>What is a minimum spanning tree?</h2>
            <p>A minimum spanning tree (MST) is a spanning tree of a connected, undirected, weighted graph whose total edge weight is as small as possible.</p>
            <div class="formula-box">Minimize the sum of selected edge weights</div>
            <p>In our previous four-city example, AB, BD and CD form a spanning tree costing 12. AC, BC and CD form a cheaper spanning tree costing 6. Both connect all cities without cycles, but only the second is minimum.</p>
            <p>Applications include designing cable networks, roads and pipelines when edge weights represent construction costs.</p>
            <p>Now try a larger network of seven cities. There are more possible spanning trees, so finding the cheapest one by trial and error becomes harder.</p>
        </section>
        <section class="panel">

            <div class="lesson-meta">
                INTERACTIVE ACTIVITY
            </div>

            <h2>Find the cheapest network</h2>

            <p>
                Click the roads to select or deselect them.
                Connect all seven cities without creating
                a cycle.
            </p>

            <p>
                Find a spanning tree with the smallest possible total cost.
            </p>

            <div class="graph-container"
                 id="lesson-graph"></div>


            <div class="graph-legend">

                <span class="legend-item">

                    <span class="legend-dot
                                 legend-selected"></span>

                    Selected road

                </span>

                <span class="legend-item">

                    <span class="legend-dot
                                 legend-default"></span>

                    Unselected road

                </span>

            </div>


            <div class="activity-stats">

                <div class="activity-stat">

                    <span>Selected edges</span>

                    <strong id="tree-edge-count">
                        0 / 6
                    </strong>

                </div>


                <div class="activity-stat">

                    <span>Total cost</span>

                    <strong id="tree-cost">0</strong>

                </div>


                <div class="activity-stat">

                    <span>Connected groups</span>

                    <strong id="tree-components">
                        7
                    </strong>

                </div>


                <div class="activity-stat">

                    <span>Cycle detected</span>

                    <strong id="tree-cycle">
                        No
                    </strong>

                </div>

            </div>


            <div class="graph-status"
                 id="lesson-graph-status"
                 aria-live="polite">

                Select roads to connect the cities.

            </div>


            <div class="graph-controls">

                <button class="btn btn-secondary"
                        id="tree-reset">

                    Reset Selection

                </button>

            </div>

        </section>



        <section class="panel">
            <h2>Why do we need an algorithm?</h2>
            <p>Enumerating every possible spanning tree can become impractical as graphs grow. Prim's algorithm constructs an MST by repeatedly choosing a minimum-weight edge crossing from the current tree to an outside vertex.</p>
            <p>Different spanning trees may tie for the minimum cost. Any optimal spanning tree is acceptable.</p>
        </section>
    `,
    graph: {
        n: 7,
        edges: [[0,1,4],[0,2,3],[1,2,2],[1,3,5],[2,3,7],[2,4,6],[3,4,1],[3,5,8],[4,5,4],[4,6,9],[5,6,2]],
        positions: [{x:70,y:200,label:"A"},{x:210,y:70,label:"B"},{x:210,y:330,label:"C"},{x:360,y:70,label:"D"},{x:360,y:330,label:"E"},{x:510,y:70,label:"F"},{x:630,y:330,label:"G"}],
        showWeights: true
    },
    questions: [
        {question:"What makes a spanning tree minimum?",options:["It has the smallest total edge weight among spanning trees","It has the most edges","It contains every edge"],correct:0,explanation:"An MST minimizes total weight while connecting all vertices without cycles."},
        {question:"Two valid spanning trees cost 12 and 6. Which is cheaper?",options:["12","6","Both cost the same"],correct:1,explanation:"The tree costing 6 is cheaper. A comparison alone does not prove global optimality."},
        {question:"How many edges does an MST of seven vertices have?",options:["7","5","6"],correct:2,explanation:"Every spanning tree has n - 1 edges."},
        {question:"Can a graph have more than one MST?",options:["Yes, if different trees attain the same minimum cost","No, never","Only if disconnected"],correct:0,explanation:"Distinct spanning trees can have equal optimal total weight."}
    ]
});

lessons.push({
    id: 3,
    title: "Prim's Idea",
    subtitle: "Grow a tree one edge at a time",
    description: "Practice the greedy selection rule.",
    activity: "prim-guided",
    content: `
        <section class="panel"><h2>How does Prim's algorithm work?</h2>
        <p>Start with any vertex in a connected, undirected weighted graph. At each step choose a minimum-weight edge with exactly one endpoint inside the current tree. Add that edge and its outside endpoint.</p>
        <p>This is a greedy choice. The cheapest edge in the entire graph is not necessarily eligible. An edge joining two visited vertices would create a cycle; an edge joining two unvisited vertices cannot extend the current tree.</p>
        <div class="formula-box">Choose the cheapest edge crossing from visited to unvisited vertices.</div>
        <p>Stop when every vertex has joined the tree. The result has n - 1 edges and minimum total weight. Equal minimum candidate weights may be resolved in either order.</p></section>
        <section class="panel"><h2>Think like Prim</h2><p>Start at A. Click a road to make your next choice. Orange roads are eligible; blue roads are selected; green vertices are visited.</p>
        <div class="graph-container" id="lesson-graph"></div>
        <div class="activity-stats"><div class="activity-stat"><span>Visited vertices</span><strong id="guided-visited">1 / 4</strong></div><div class="activity-stat"><span>Selected edges</span><strong id="guided-edges">0 / 3</strong></div><div class="activity-stat"><span>Total cost</span><strong id="guided-cost">0</strong></div></div>
        <p id="guided-candidates"></p><div class="graph-status" id="lesson-graph-status" aria-live="polite"></div>
        <div class="graph-controls"><button class="btn btn-secondary" id="guided-reset">Reset Activity</button></div></section>
        <section class="panel"><h2>Why the nearest-neighbor rule fails</h2>
<p>Wrong rule: choose the cheapest edge from only the last visited vertex to an unvisited vertex.</p>
<svg viewBox="0 0 340 220" role="img" aria-label="Edges AB 1, AC 2, BC 10, BD 3, CD 4" style="width:100%;max-width:520px;display:block;margin:auto">
<line x1="40" y1="110" x2="170" y2="30" stroke="#94a3b8" stroke-width="2"/><rect x="92.0" y="58.0" width="26" height="24" rx="4" fill="white"/><text x="105.0" y="75.0" text-anchor="middle" fill="#142538">1</text>
<line x1="40" y1="110" x2="170" y2="190" stroke="#94a3b8" stroke-width="2"/><rect x="92.0" y="138.0" width="26" height="24" rx="4" fill="white"/><text x="105.0" y="155.0" text-anchor="middle" fill="#142538">2</text>
<line x1="170" y1="30" x2="170" y2="190" stroke="#94a3b8" stroke-width="2"/><rect x="157.0" y="98.0" width="26" height="24" rx="4" fill="white"/><text x="170.0" y="115.0" text-anchor="middle" fill="#142538">10</text>
<line x1="170" y1="30" x2="300" y2="110" stroke="#94a3b8" stroke-width="2"/><rect x="222.0" y="58.0" width="26" height="24" rx="4" fill="white"/><text x="235.0" y="75.0" text-anchor="middle" fill="#142538">3</text>
<line x1="170" y1="190" x2="300" y2="110" stroke="#94a3b8" stroke-width="2"/><rect x="222.0" y="138.0" width="26" height="24" rx="4" fill="white"/><text x="235.0" y="155.0" text-anchor="middle" fill="#142538">4</text>
<circle cx="40" cy="110" r="19" fill="#0f766e"/><text x="40" y="115" text-anchor="middle" fill="white">A</text><circle cx="170" cy="30" r="19" fill="#0f766e"/><text x="170" y="35" text-anchor="middle" fill="white">B</text><circle cx="170" cy="190" r="19" fill="#0f766e"/><text x="170" y="195" text-anchor="middle" fill="white">C</text><circle cx="300" cy="110" r="19" fill="#0f766e"/><text x="300" y="115" text-anchor="middle" fill="white">D</text></svg><p><strong>Wrong rule:</strong> A → B → D → C. Cost = 1 + 3 + 4 = 8.</p>
<p><strong>Prim:</strong> AB, AC, BD. Cost = 1 + 2 + 3 = 6.</p>
<p>After adding B, the wrong rule ignores AC (weight 2) because A is not the last visited vertex. Prim considers the entire tree boundary, so it selects AC instead of BD (weight 3).</p></section>
<section class="panel"><h2>Why is this useful?</h2><p>Instead of enumerating spanning trees, Prim grows a single tree. The cut property guarantees that a minimum-weight edge crossing the current tree boundary is a safe choice. In the next lesson we will explore how keys and a priority queue help implement this rule.</p></section>`,
    graph: {n:4, edges:[[0,1,4],[0,2,2],[1,2,1],[1,3,5],[2,3,3]], positions:[{x:100,y:200,label:"A"},{x:350,y:65,label:"B"},{x:350,y:335,label:"C"},{x:600,y:200,label:"D"}],showWeights:true},
    questions:[
        {question:"Which edge is eligible?",options:["An edge with exactly one visited endpoint","Any edge in the graph","An edge between two visited vertices"],correct:0,explanation:"An eligible edge extends the current tree to a new vertex."},
        {question:"Which eligible edge should Prim choose?",options:["The largest weight","A minimum weight","Any weight"],correct:1,explanation:"Prim uses a greedy minimum-weight choice."},
        {question:"Why reject an edge between two visited vertices?",options:["It is always expensive","It is always negative","It would create a cycle"],correct:2,explanation:"The current tree already connects those vertices."},
        {question:"When does Prim finish on a connected graph?",options:["When all vertices are visited","When all edges are selected","After the first edge"],correct:0,explanation:"All vertices are connected with n - 1 selected edges."}
    ]
});

lessons.push({
    id: 4,
    title: "Prim Step by Step",
    subtitle: "Explore the actual algorithm execution",
    description: "Follow each recorded step and observe how keys, parents and the priority queue change.",
    activity: "prim-trace",
    content: `
    <section class="panel"><h2>How does Prim remember its choices?</h2>
    <p>The key of an outside vertex is the cheapest known edge connecting it to the current tree, not the distance from the starting vertex. Its parent is the visited endpoint of that edge. Initially the starting vertex has key 0 and all other keys are infinity.</p>
    <p>A priority queue stores (key, vertex) pairs and lets us extract the smallest key. When a better connection is found, our implementation inserts a new pair. Older pairs can remain in the heap; these stale entries are skipped when extracted.</p></section>
    <section class="panel"><h2>Follow the algorithm</h2><p>Use Next Step to replay actual snapshots recorded by our Prim function. Each add step includes the neighbor updates. Orange edges cross the tree boundary; selected edges form the growing tree.</p>
    <div class="graph-container" id="lesson-graph"></div>
    <div class="activity-stats"><div class="activity-stat"><span>Execution</span><strong id="trace-counter"></strong></div><div class="activity-stat"><span>Visited vertices</span><strong id="trace-visited"></strong></div><div class="activity-stat"><span>Total weight</span><strong id="trace-cost"></strong></div></div>
    <div class="graph-status" id="lesson-graph-status" aria-live="polite"></div>
    <div class="graph-controls"><button class="btn btn-secondary" id="trace-reset">Reset</button><button class="btn btn-secondary" id="trace-prev">Previous</button><button class="btn btn-primary" id="trace-next">Next Step</button></div>
    <h3>Predict the next vertex</h3><p>Choose the unvisited vertex with the smallest finite key before advancing.</p><div id="trace-predict" class="graph-controls"></div><div id="trace-feedback" class="graph-status" aria-live="polite"></div><h3>Vertex information</h3><table style="width:100%;text-align:left;border-collapse:separate;border-spacing:8px"><thead><tr><th>Vertex</th><th>Key</th><th>Parent</th><th>Visited</th></tr></thead><tbody id="trace-table"></tbody></table>
    <h3>Current code in prim.js</h3><p id="trace-code-note" aria-live="polite"></p><pre id="trace-code" tabindex="0" style="white-space:pre;overflow:auto;background:#142538;color:#e2e8f0;padding:16px;border-radius:8px;line-height:1.5"></pre><h3>Priority queue</h3><p>Pairs are displayed in heap order, not necessarily sorted order. The root has the minimum key. Stale pairs are marked.</p><div class="formula-box" id="trace-queue"></div></section>
    <section class="panel"><h2>Why does the tree remain optimal?</h2><p>Each new parent edge is a minimum-weight edge crossing the current tree boundary. By the cut property, it is safe to add such an edge. On a connected graph the result contains every vertex and exactly n − 1 edges.</p><p>Continue through the final recorded step before completing the knowledge check.</p></section>`,
    graph: {"n": 7, "edges": [[0, 1, 4], [0, 2, 3], [1, 2, 2], [1, 3, 5], [2, 3, 7], [2, 4, 6], [3, 4, 1], [3, 5, 8], [4, 5, 4], [4, 6, 9], [5, 6, 2]], "positions": [{"x": 70, "y": 200, "label": "A"}, {"x": 220, "y": 65, "label": "B"}, {"x": 220, "y": 335, "label": "C"}, {"x": 370, "y": 65, "label": "D"}, {"x": 370, "y": 335, "label": "E"}, {"x": 530, "y": 65, "label": "F"}, {"x": 630, "y": 335, "label": "G"}], "showWeights": true},
    questions:[
        {question:"What does the key of an unvisited vertex represent?",options:["The cheapest known edge from the tree to that vertex","The distance from the starting vertex","The number of neighbors"],correct:0,explanation:"Prim tracks a single connecting edge, not a path distance."},
        {question:"After adding C, why does B's key change from 4 to 2?",options:["B has been removed","C offers a cheaper connection to B","All weights decrease"],correct:1,explanation:"The edge C–B has weight 2, improving on A–B with weight 4."},
        {question:"What happens to a stale queue entry?",options:["It adds another edge","It increases the total cost","It is skipped"],correct:2,explanation:"An outdated pair must not add a vertex or edge again."},
        {question:"What is the final MST weight in this example?",options:["17","18","24"],correct:0,explanation:"The selected edges have weights 3, 2, 5, 1, 4 and 2."}
    ]
});

lessons.push({
  "id": 5,
  "title": "From Idea to Code",
  "description": "Connect the recorded execution to the JavaScript implementation.",
  "activity": "code-walkthrough",
  "sections": [
    [
      "Adjacency list",
      "Each undirected edge is stored in both directions.",
      "function buildAdjacencyList(n, edges) {\n    const adjacency = Array.from(\n        { length: n },\n        () => []\n    );\n\n    for (const [u, v, w] of edges) {\n        adjacency[u].push({\n            vertex: v,\n            weight: w\n        });\n\n        adjacency[v].push({\n            vertex: u,\n            weight: w\n        });\n    }\n\n    return adjacency;\n}"
    ],
    [
      "Initialization",
      "Infinity means no known connection. The parent starts at -1 and every vertex starts outside the tree.",
      "const adjacency = buildAdjacencyList(n, edges);\n\n    const key = new Array(n).fill(Infinity);\n    const parent = new Array(n).fill(-1);\n    const inTree = new Array(n).fill(false);\n\n    const pq = new PrimPriorityQueue();\n\n    const treeEdges = [];\n    const steps = [];\n\n    let totalWeight = 0;\n    let components = 0;"
    ],
    [
      "Start and extract",
      "The root gets key zero. The heap returns a pair with minimum key.",
      "key[root] = 0;\npq.push(0, root);\n\nwhile (!pq.isEmpty()) {\n    const entry = pq.pop();\n    const u = entry.vertex;\n    // Remaining loop body shown in the next sections.\n}"
    ],
    [
      "Stale entries",
      "An old pair is ignored if its vertex is already visited or its key no longer matches.",
      "// Ignore outdated priority queue entries.\n            if (\n                inTree[u] ||\n                entry.key !== key[u]\n            ) {\n                record(\n                    \"skip\",\n                    `Skip stale entry (${entry.key}, ${u}).`,\n                    u\n                );\n\n                continue;\n            }"
    ],
    [
      "Add to tree",
      "The parent edge becomes part of the MST and its weight is added to the total.",
      "// Add the selected vertex to the tree.\n            inTree[u] = true;\n\n            // The root has no parent edge.\n            if (parent[u] !== -1) {\n                treeEdges.push({\n                    u: parent[u],\n                    v: u,\n                    weight: key[u]\n                });\n\n                totalWeight += key[u];\n            }"
    ],
    [
      "Improve keys",
      "For every unvisited neighbor, replace its key and parent only if the edge is cheaper. Push a new pair.",
      "// Examine all neighbors of the new vertex.\n            for (const neighbor of adjacency[u]) {\n                const v = neighbor.vertex;\n                const w = neighbor.weight;\n\n                // Improve the connection to an outside vertex.\n                if (!inTree[v] && w < key[v]) {\n                    key[v] = w;\n                    parent[v] = u;\n\n                    // Insert the improved key.\n                    // Old entries remain in the queue.\n                    pq.push(w, v);\n                }\n            }"
    ],
    [
      "Disconnected graphs",
      "Restart from each remaining vertex to construct a minimum spanning forest.",
      "// Process the component containing the start vertex.\n    runComponent(start);\n\n    // Process remaining disconnected components.\n    for (let v = 0; v < n; v++) {\n        if (!inTree[v]) {\n            runComponent(v);\n        }\n    }"
    ]
  ],
  "content": "<section class=\"panel\"><h2>From graph to program</h2><p>Our implementation uses an adjacency list, key and parent arrays, visited flags and a min-heap of (key, vertex) pairs. Explore the code in order.</p><h3 id=\"code-title\"></h3><p id=\"code-explanation\"></p><pre style=\"background:#142538;color:#e2e8f0;padding:20px;border-radius:8px;overflow:auto;white-space:pre\"><code id=\"code-source\"></code></pre><div class=\"graph-status\" id=\"code-counter\"></div><div class=\"graph-controls\"><button class=\"btn btn-secondary\" id=\"code-prev\">Previous</button><button class=\"btn btn-primary\" id=\"code-next\">Next</button></div><h3>Complete the condition</h3><p>When should a neighbor's key be improved?</p><div id=\"code-choices\" class=\"graph-controls\"></div><div id=\"code-feedback\" class=\"graph-status\" aria-live=\"polite\"></div></section><section class=\"panel\"><h2>Efficiency</h2><p>With duplicate heap entries, at most O(n+m) pushes and pops occur, including one initial insertion per connected component. Runtime is O(n + m log(m+1)) and auxiliary space is O(n+m) without recording. For simple connected graphs this is commonly written O(m log n). Recording snapshots adds time and memory, so it is disabled for performance tests.</p><p>In Stage 5, the change to B's key from 4 to 2 illustrates the neighbor-update condition; the older pair is later skipped.</p></section>",
  "questions": [
    {
      "question": "What does the heap store?",
      "options": [
        "(key, vertex) pairs",
        "Only edge counts",
        "All possible trees"
      ],
      "correct": 0,
      "explanation": "The minimum key is extracted first."
    },
    {
      "question": "Why skip stale entries?",
      "options": [
        "To remove negative edges",
        "To avoid processing outdated connections",
        "To sort vertices alphabetically"
      ],
      "correct": 1,
      "explanation": "A stale pair no longer represents a current eligible key."
    },
    {
      "question": "What does parent[v] represent?",
      "options": [
        "The cheapest known predecessor in the tree",
        "The number of vertices",
        "The distance from the root"
      ],
      "correct": 0,
      "explanation": "The parent identifies the connecting edge."
    },
    {
      "question": "What does the algorithm return for disconnected graphs?",
      "options": [
        "A single spanning tree",
        "No edges",
        "A minimum spanning forest"
      ],
      "correct": 2,
      "explanation": "Each connected component gets its own tree."
    }
  ]
});
