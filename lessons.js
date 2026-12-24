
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