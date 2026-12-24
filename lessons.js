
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