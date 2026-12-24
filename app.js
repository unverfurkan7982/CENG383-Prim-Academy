
// ==========================================
// TEMPORARY GRAPH VISUALIZATION TEST
// This will be replaced by the lesson system.
// ==========================================

const mainContent = document.getElementById("main-content");


// Example graph.
const demoEdges = [
    [0, 1, 4],
    [0, 2, 2],
    [1, 2, 1],
    [1, 3, 5],
    [2, 3, 3]
];


// Fixed vertex positions.
const demoPositions = [
    { x: 100, y: 200 },
    { x: 350, y: 65 },
    { x: 350, y: 335 },
    { x: 600, y: 200 }
];


// Run the actual Prim implementation.
const demoResult = prim(
    4,
    demoEdges,
    0,
    true
);

let stepIndex = 0;


// Add the test panel to the existing page.
const demoPanel = document.createElement("section");

demoPanel.className = "panel";

demoPanel.innerHTML = `
    <div class="lesson-meta">
        DEVELOPMENT TEST
    </div>

    <h2>Interactive Prim Visualization</h2>

    <p>
        Use the controls below to explore the recorded
        steps of Prim's algorithm.
    </p>

    <div class="graph-container" id="demo-graph"></div>

    <div class="graph-legend">

        <span class="legend-item">
            <span class="legend-dot legend-tree"></span>
            Minimum spanning tree
        </span>

        <span class="legend-item">
            <span class="legend-dot legend-candidate"></span>
            Candidate edge
        </span>

        <span class="legend-item">
            <span class="legend-dot legend-default"></span>
            Unselected
        </span>

    </div>

    <div class="graph-status"
         id="demo-status"
         aria-live="polite">
    </div>

    <div class="graph-status"
         id="demo-click-status"
         aria-live="polite">

        Click a vertex or an edge to inspect it.

    </div>

    <div class="graph-controls">

        <button class="btn btn-secondary" id="demo-reset">
            Reset
        </button>

        <button class="btn btn-secondary" id="demo-previous">
            Previous
        </button>

        <button class="btn btn-primary" id="demo-next">
            Next Step
        </button>

    </div>
`;


// Insert the panel before the development notice.
const developmentNotice =
    mainContent.querySelector(".info-box");

mainContent.insertBefore(
    demoPanel,
    developmentNotice
);


// Create the graph renderer.
const demoRenderer = new GraphRenderer(
    "#demo-graph",
    {
        width: 700,
        height: 400
    }
);


demoRenderer.setGraph(
    4,
    demoEdges,
    demoPositions,
    {
        showWeights: true,

        onVertexClick: vertex => {

            document.getElementById(
                "demo-click-status"
            ).textContent =
                `You selected vertex ${vertex}.`;
        },

        onEdgeClick: edge => {

            document.getElementById(
                "demo-click-status"
            ).textContent =
                `Edge ${edge.u}–${edge.v}, weight ${edge.weight}.`;
        }
    }
);


// Display a recorded algorithm step.
function displayDemoStep() {

    const step = demoResult.steps[stepIndex];

    demoRenderer.setState({
        inTree: step.inTree,
        treeEdges: step.treeEdges,
        candidateEdges: step.candidateEdges,
        currentVertex: step.currentVertex,
        key: step.key
    });

    document.getElementById(
        "demo-status"
    ).textContent =
        `Step ${stepIndex + 1}/${demoResult.steps.length}` +
        ` | ${step.message}` +
        ` | Total weight: ${step.totalWeight}`;

    document.getElementById(
        "demo-previous"
    ).disabled = stepIndex === 0;

    document.getElementById(
        "demo-next"
    ).disabled =
        stepIndex === demoResult.steps.length - 1;
}


// Next step.
document.getElementById(
    "demo-next"
).addEventListener("click", () => {

    if (stepIndex < demoResult.steps.length - 1) {
        stepIndex++;
        displayDemoStep();
    }
});


// Previous step.
document.getElementById(
    "demo-previous"
).addEventListener("click", () => {

    if (stepIndex > 0) {
        stepIndex--;
        displayDemoStep();
    }
});


// Reset.
document.getElementById(
    "demo-reset"
).addEventListener("click", () => {

    stepIndex = 0;
    displayDemoStep();
});


// Display the initial state.
displayDemoStep();