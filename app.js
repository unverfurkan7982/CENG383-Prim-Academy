
// ==========================================
// PRIM'S ACADEMY
// Lesson navigation and interaction system
// ==========================================

const lessonMain =
    document.getElementById("main-content");

const lessonLinks =
    document.querySelectorAll(".lesson-link");

const welcomeContent = lessonMain.innerHTML;

let currentLesson = 0;

let completedLessons = new Set();

let correctQuestions = new Set();
let activityCompleted = true;


// ==========================================
// PROGRESS MANAGEMENT
// ==========================================

function loadProgress() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("primAcademyProgress")
        );

        if (Array.isArray(saved)) {

            completedLessons = new Set(
                saved.filter(
                    id => Number.isInteger(id) &&
                          id >= 0 &&
                          id < lessons.length
                )
            );
        }

    } catch (error) {

        completedLessons = new Set();
    }
}


function saveProgress() {

    try {

        localStorage.setItem(
            "primAcademyProgress",
            JSON.stringify([...completedLessons])
        );

    } catch (error) {

        console.warn("Progress could not be saved.");
    }
}


function updateProgress() {

    const count = completedLessons.size;

    document.getElementById(
        "progress-fill"
    ).style.width = `${count / 6 * 100}%`;

    document.getElementById(
        "progress-text"
    ).textContent =
        `${count} of 6 lessons completed`;

    document.getElementById(
        "progress-track"
    ).setAttribute("aria-valuenow", count);


    lessonLinks.forEach((button, index) => {

        const unlocked =
            index === 0 ||
            completedLessons.has(index - 1);

        const available = index < lessons.length;

        button.disabled = !unlocked || !available;

        button.classList.toggle(
            "completed",
            completedLessons.has(index)
        );

        button.classList.toggle(
            "active",
            index === currentLesson
        );

        if (index === currentLesson) {

            button.setAttribute(
                "aria-current",
                "step"
            );

        } else {

            button.removeAttribute("aria-current");
        }

        button.querySelector(
            ".lesson-number"
        ).textContent =
            completedLessons.has(index)
                ? "✓"
                : index + 1;
    });
}


// ==========================================
// QUIZ GENERATION
// ==========================================

function createQuiz(questions) {

    return `
        <section class="panel quiz-panel">

            <div class="lesson-meta">
                KNOWLEDGE CHECK
            </div>

            <h2>Check your understanding</h2>

            <p>
                Answer all questions correctly
                to complete this lesson.
            </p>

            ${questions.map((question, index) => `

                <div class="quiz-question">

                    <h3>
                        ${index + 1}. ${question.question}
                    </h3>

                    <div class="quiz-options">

                        ${question.options.map(
                            (option, optionIndex) => `

                            <button
                                class="quiz-option"
                                data-question="${index}"
                                data-option="${optionIndex}">

                                <span class="option-letter">
                                    ${String.fromCharCode(
                                        65 + optionIndex
                                    )}
                                </span>

                                ${option}

                            </button>

                        `).join("")}

                    </div>

                    <div
                        class="quiz-feedback"
                        id="feedback-${index}"
                        aria-live="polite">
                    </div>

                </div>

            `).join("")}

            <div class="quiz-score" id="quiz-score">

                0 of ${questions.length} correct

            </div>

        </section>
    `;
}


function setupQuiz(lesson) {

    const options =
        lessonMain.querySelectorAll(".quiz-option");

    options.forEach(button => {

        button.addEventListener("click", () => {

            const questionIndex =
                Number(button.dataset.question);

            const optionIndex =
                Number(button.dataset.option);

            const question =
                lesson.questions[questionIndex];

            const feedback =
                document.getElementById(
                    `feedback-${questionIndex}`
                );

            const questionButtons =
                lessonMain.querySelectorAll(
                    `[data-question="${questionIndex}"]`
                );

            questionButtons.forEach(item => {

                item.classList.remove(
                    "correct",
                    "incorrect"
                );
            });


            if (optionIndex === question.correct) {

                correctQuestions.add(questionIndex);

                button.classList.add("correct");

                feedback.className =
                    "quiz-feedback feedback-correct";

                feedback.textContent =
                    "Correct! " + question.explanation;

                questionButtons.forEach(item => {
                    item.disabled = true;
                });

            } else {

                button.classList.add("incorrect");

                feedback.className =
                    "quiz-feedback feedback-incorrect";

                feedback.textContent =
                    "Not quite. Try again!";
            }


            document.getElementById(
                "quiz-score"
            ).textContent =
                `${correctQuestions.size} of ` +
                `${lesson.questions.length} correct`;

                updateCompletionButton(lesson);
        });
    });
}


// ==========================================
// GRAPH INTERACTION
// ==========================================

function setupLessonGraph(lesson) {
    if (lesson.activity === "code-walkthrough") { setupCodeWalkthrough(lesson); return; }
    if (lesson.activity === "prim-trace") {
        setupPrimTrace(lesson);
        return;
    }
    if (lesson.activity === "prim-guided") {
        setupGuidedPrim(lesson);
        return;
    }

    if (lesson.activity === "spanning-tree" ||
        lesson.activity === "minimum-spanning-tree") {

        setupSpanningTreeActivity(lesson);

        return;
    }

    if (!lesson.graph) {
        return;
    }

    const graph = lesson.graph;

    const renderer = new GraphRenderer(
        "#lesson-graph"
    );

    const status = document.getElementById(
        "lesson-graph-status"
    );

    const labels = graph.positions.map(
        position => position.label
    );


    renderer.setGraph(
        graph.n,
        graph.edges,
        graph.positions,
        {
            showWeights: graph.showWeights,

            onVertexClick: vertex => {

                const degree = graph.edges.filter(
                    ([u, v]) =>
                        u === vertex || v === vertex
                ).length;

                status.textContent =
                    `City ${labels[vertex]} is a vertex. ` +
                    `It has ${degree} connected roads.`;

                const highlighted = Array(
                    graph.n
                ).fill(false);

                highlighted[vertex] = true;

                renderer.setState({
                    inTree: highlighted,
                    currentVertex: vertex,
                    selectedEdges: []
                });
            },

            onEdgeClick: edge => {

                status.textContent =
                    `This road is an edge connecting ` +
                    `cities ${labels[edge.u]} and ` +
                    `${labels[edge.v]}.`;

                renderer.setState({
                    inTree: [],
                    currentVertex: null,
                    selectedEdges: [edge.id]
                });
            }
        }
    );
}


// ==========================================
// LESSON NAVIGATION
// ==========================================

function showLesson(index) {

    if (!lessons[index]) {
        return;
    }

    if (
        index > 0 &&
        !completedLessons.has(index - 1)
    ) {
        return;
    }

    currentLesson = index;

    correctQuestions = new Set();

    const lesson = lessons[index];
    activityCompleted = !lesson.activity;
    lessonMain.innerHTML = `

        <div class="lesson-meta">
            LESSON ${String(index + 1).padStart(2, "0")} / 06
        </div>

        <h2 class="page-title">
            ${lesson.title}
        </h2>

        <p class="page-description">
            ${lesson.description}
        </p>

        ${lesson.content}

        ${createQuiz(lesson.questions)}

        <div class="lesson-actions">

            <button class="btn btn-secondary"
                    id="back-lesson">

                &larr; Back

            </button>

            <button class="btn btn-primary"
                    id="complete-lesson"
                    disabled>

                Complete Lesson &rarr;

            </button>

        </div>
    `;


    setupLessonGraph(lesson);

    setupQuiz(lesson);

    updateProgress();


    document.getElementById(
        "back-lesson"
    ).addEventListener("click", () => {

        if (index === 0) {

            showWelcome();

        } else {

            showLesson(index - 1);
        }
    });


    document.getElementById(
        "complete-lesson"
    ).addEventListener("click", () => {

        if (
            correctQuestions.size !==
            lesson.questions.length || !activityCompleted
        ) {
            return;
        }

        completedLessons.add(index);

        saveProgress();

        updateProgress();

        if (lessons[index + 1]) {

            showLesson(index + 1);

        } else {

            showCompletion(index);
        }
    });


    window.scrollTo(0, 0);
}


// ==========================================
// LESSON COMPLETION SCREEN
// ==========================================

function showCompletion(index) {

    lessonMain.innerHTML = `

        <section class="panel completion-panel">

            <div class="completion-icon">✓</div>

            <div class="lesson-meta">
                LESSON COMPLETED
            </div>

            <h2 class="page-title">
                Well done!
            </h2>

            <p>
                You successfully completed
                ${lessons[index].title}.
            </p>

            <p>
                Your progress has been saved.
            </p>

            <div class="info-box">

                <strong>${completedLessons.size === 6 ? "Course completed!" : "Lesson completed"}</strong>
                <p>${completedLessons.size === 6 ? "You completed all six lessons of Prim’s Academy." : "Continue your learning journey from the sidebar."}</p>

            </div>

            <div class="graph-controls">

                <button class="btn btn-secondary"
                        id="review-lesson">

                    Review Lesson

                </button>

                <button class="btn btn-primary"
                        id="return-home">

                    Return Home

                </button>

            </div>

        </section>
    `;


    document.getElementById(
        "review-lesson"
    ).addEventListener("click", () => {

        showLesson(index);
    });


    document.getElementById(
        "return-home"
    ).addEventListener("click", showWelcome);

    window.scrollTo(0, 0);
}


// ==========================================
// WELCOME SCREEN
// ==========================================

function showWelcome() {

    currentLesson = 0;

    lessonMain.innerHTML = welcomeContent;

    const notice =
        lessonMain.querySelector(".info-box");

    if (notice) {
        notice.remove();
    }

    const startButton =
        document.getElementById("continue-button");

    startButton.disabled = false;

    startButton.addEventListener("click", () => {

        showLesson(0);
    });

    updateProgress();

    window.scrollTo(0, 0);
}


// ==========================================
// APPLICATION INITIALIZATION
// ==========================================

lessonLinks.forEach(button => {

    button.addEventListener("click", () => {

        showLesson(
            Number(button.dataset.lesson)
        );
    });
});

loadProgress();

showWelcome();


// ==========================================
// SPANNING TREE ACTIVITY
// ==========================================

function updateCompletionButton(lesson) {

    const allCorrect =
        correctQuestions.size ===
        lesson.questions.length;

    document.getElementById(
        "complete-lesson"
    ).disabled =
        !allCorrect || !activityCompleted;
}


function setupSpanningTreeActivity(lesson) {

    const graph = lesson.graph;
    const requireMinimum = lesson.activity === "minimum-spanning-tree";
    const optimum = requireMinimum ? prim(graph.n, graph.edges, 0, false) : null;
    if (requireMinimum && !optimum.connected) {
        throw new Error("MST activity requires a connected graph.");
    }

    const selectedEdges = new Set();

    const renderer = new GraphRenderer(
        "#lesson-graph"
    );

    const status = document.getElementById(
        "lesson-graph-status"
    );


    function updateActivity() {

        const chosenEdges =
            [...selectedEdges].map(
                index => graph.edges[index]
            );

        const result = analyzeTree(
            graph.n,
            chosenEdges
        );


        renderer.setState({

            selectedEdges: [...selectedEdges]

        });


        document.getElementById(
            "tree-edge-count"
        ).textContent =
            `${result.edgeCount} / ` +
            `${result.requiredEdges}`;


        document.getElementById(
            "tree-cost"
        ).textContent =
            result.totalWeight;


        document.getElementById(
            "tree-components"
        ).textContent =
            result.components;


        document.getElementById(
            "tree-cycle"
        ).textContent =
            result.hasCycle ? "Yes" : "No";


        status.className = "graph-status";


        const optimal = !requireMinimum || result.totalWeight === optimum.totalWeight;

        if (result.isSpanningTree && !optimal) {
            status.textContent = "Valid spanning tree, but a cheaper solution exists. Try replacing an expensive road.";
        } else if (result.isSpanningTree && requireMinimum) {
            status.classList.add("activity-success");
            status.textContent = "Excellent! You found a minimum spanning tree. Minimum cost: " + result.totalWeight + ".";
        } else if (result.isSpanningTree) {

            status.classList.add(
                "activity-success"
            );

            status.textContent =
                "Correct! You constructed a valid " +
                "spanning tree. All cities are connected " +
                "without cycles. Total cost: " +
                result.totalWeight + ".";

        } else if (result.hasCycle) {

            status.classList.add(
                "activity-error"
            );

            status.textContent =
                "Your selection contains a cycle. " +
                "Remove a road and try again.";

        } else {

            status.textContent =
                `There are ${result.components} ` +
                "connected groups. Keep connecting " +
                "the cities without creating a cycle.";
        }


        activityCompleted =
            result.isSpanningTree && optimal;

        updateCompletionButton(lesson);
    }


    renderer.setGraph(

        graph.n,

        graph.edges,

        graph.positions,

        {

            showWeights: true,

            onEdgeClick: edge => {

                if (selectedEdges.has(edge.id)) {

                    selectedEdges.delete(edge.id);

                } else {

                    selectedEdges.add(edge.id);
                }

                updateActivity();
            }
        }
    );


    document.getElementById(
        "tree-reset"
    ).addEventListener("click", () => {

        selectedEdges.clear();

        updateActivity();
    });


    updateActivity();
}
function setupGuidedPrim(lesson) {
    const graph = lesson.graph;
    const visited = new Set([0]);
    const selected = new Set();
    const renderer = new GraphRenderer("#lesson-graph");
    const status = document.getElementById("lesson-graph-status");
    const candidates = () => graph.edges.map((e,i) => i).filter(i => {
        const [u,v] = graph.edges[i];
        return visited.has(u) !== visited.has(v);
    });
    function update(message, error = false) {
        const eligible = candidates();
        renderer.setState({inTree: Array.from({length:graph.n}, (_,i)=>visited.has(i)), selectedEdges:[...selected], candidateEdges:eligible, currentVertex:null});
        document.getElementById("guided-visited").textContent = `${visited.size} / ${graph.n}`;
        document.getElementById("guided-edges").textContent = `${selected.size} / ${graph.n-1}`;
        document.getElementById("guided-cost").textContent = [...selected].reduce((sum,i)=>sum+graph.edges[i][2],0);
        document.getElementById("guided-candidates").textContent = "Eligible roads: " + (eligible.map(i=>{const [u,v,w]=graph.edges[i];return `${graph.positions[u].label}–${graph.positions[v].label} (${w})`;}).join(", ") || "None");
        activityCompleted = visited.size === graph.n;
        status.className = "graph-status";
        if(error) status.classList.add("activity-error");
        else if(activityCompleted) status.classList.add("activity-success");
        status.textContent = message;
        updateCompletionButton(lesson);
    }
    renderer.setGraph(graph.n,graph.edges,graph.positions,{showWeights:true,onEdgeClick:edge=>{
        if(visited.size === graph.n) return;
        const [u,v,w] = graph.edges[edge.id];
        if(visited.has(u)&&visited.has(v)) return update("Both endpoints are already in the tree. Adding this road would create a cycle.",true);
        if(!visited.has(u)&&!visited.has(v)) return update("Neither endpoint is in the tree. Choose a road that extends it.",true);
        if(w!==Math.min(...candidates().map(i=>graph.edges[i][2]))) return update("A cheaper eligible road exists. Try again.",true);
        selected.add(edge.id);
        visited.add(u); visited.add(v);
        update(visited.size===graph.n ? "Excellent! Prim's algorithm is complete. You constructed an MST." : "Correct! Choose the next cheapest eligible road.");
    }});
    document.getElementById("guided-reset").addEventListener("click",()=>{
        visited.clear(); visited.add(0); selected.clear(); update("Start at A. Choose the cheapest eligible road.");
    });
    update("Start at A. Choose the cheapest eligible road.");
}

// Stage 5: replay immutable snapshots from the actual Prim core.
function setupPrimTrace(lesson) {
    const g = lesson.graph;
    const run = prim(g.n, g.edges, 0, true);
    const steps = run.steps;
    const renderer = new GraphRenderer("#lesson-graph");
    const el = id => document.getElementById(id);
    const name = v => v == null || v < 0 ? "—" : g.positions[v].label;
    const keyText = k => Number.isFinite(k) ? String(k) : "∞";
    const edgeIds = list => g.edges.map((e,i) => i).filter(i => {
        const [u,v,w] = g.edges[i];
        return list.some(e => e.weight === w && ((e.u===u && e.v===v)||(e.u===v && e.v===u)));
    });
    const traceSource = {"62": " 62 |     const adjacency = buildAdjacencyList(n, edges);\n 63 | \n 64 |     const key = new Array(n).fill(Infinity);\n 65 |     const parent = new Array(n).fill(-1);\n 66 |     const inTree = new Array(n).fill(false);\n 67 | \n 68 |     const pq = new PrimPriorityQueue();\n 69 | \n 70 |     const treeEdges = [];\n 71 |     const steps = [];\n 72 | \n 73 |     let totalWeight = 0;\n 74 |     let components = 0;", "125": "125 |         components++;\n126 | \n127 |         key[root] = 0;\n128 |         pq.push(0, root);\n129 | \n130 |         record(\n131 |             \"start\",\n132 |             `Start a new tree at vertex ${root}.`,\n133 |             root\n134 |         );", "136": "136 |         while (!pq.isEmpty()) {\n137 |             const entry = pq.pop();\n138 |             const u = entry.vertex;\n139 | \n140 |             // Ignore outdated priority queue entries.\n141 |             if (\n142 |                 inTree[u] ||\n143 |                 entry.key !== key[u]\n144 |             ) {", "145": "145 |                 record(\n146 |                     \"skip\",\n147 |                     `Skip stale entry (${entry.key}, ${u}).`,\n148 |                     u\n149 |                 );\n150 | \n151 |                 continue;\n152 |             }", "155": "155 |             inTree[u] = true;\n156 | \n157 |             // The root has no parent edge.\n158 |             if (parent[u] !== -1) {", "159": "159 |                 treeEdges.push({\n160 |                     u: parent[u],\n161 |                     v: u,\n162 |                     weight: key[u]\n163 |                 });\n164 | \n165 |                 totalWeight += key[u];\n166 |             }", "169": "169 |             for (const neighbor of adjacency[u]) {\n170 |                 const v = neighbor.vertex;\n171 |                 const w = neighbor.weight;\n172 | \n173 |                 // Improve the connection to an outside vertex.\n174 |                 if (!inTree[v] && w < key[v]) {", "175": "175 |                     key[v] = w;\n176 |                     parent[v] = u;\n177 | \n178 |                     // Insert the improved key.\n179 |                     // Old entries remain in the queue.\n180 |                     pq.push(w, v);\n181 |                 }\n182 |             }", "184": "184 |             record(\n185 |                 \"add\",\n186 |                 `Add vertex ${u} and update its neighbors.`,\n187 |                 u\n188 |             );", "194": "194 |     runComponent(start);\n195 | \n196 |     // Process remaining disconnected components.\n197 |     for (let v = 0; v < n; v++) {\n198 |         if (!inTree[v]) {\n199 |             runComponent(v);\n200 |         }\n201 |     }\n202 | \n203 |     record(\n204 |         \"finish\",\n205 |         \"Prim's algorithm is complete.\"\n206 |     );", "208": "208 |     return {\n209 |         totalWeight,\n210 |         edgeCount: treeEdges.length,\n211 |         connected: components === 1,\n212 |         components,\n213 |         treeEdges,\n214 |         steps\n215 |     };"};
    function renderCode(s, previous) {
        let blocks = [], note = "";
        if (s.type === "start") {
            blocks = [62,125]; note = "Initialize arrays and heap, then insert the starting vertex.";
        } else if (s.type === "skip") {
            blocks = [136,145]; note = "Extract the stale entry and skip it. No tree edge is added.";
        } else if (s.type === "add") {
            blocks = [136,155];
            if (s.parent[s.currentVertex] !== -1) blocks.push(159);
            blocks.push(169);
            const improved = previous && s.key.some((k,i) => k !== previous.key[i]);
            if (improved) blocks.push(175);
            blocks.push(184);
            note = "Extract and accept the vertex, then inspect its neighbors. " + (improved ? "The key-update body ran for improved neighbors." : "No key-update body ran in this step.");
        } else if (s.type === "finish") {
            blocks = [194,208]; note = "Component processing is complete; record the final state and return the result. The return follows this snapshot.";
        }
        el("trace-code-note").textContent = note + " Excerpts use line numbers from the project core; gaps omit unrelated lines.";
        el("trace-code").textContent = blocks.map(b => traceSource[b]).join("\n…\n");
    }
    let index = 0;
    const predicted = new Set();
    renderer.setGraph(g.n,g.edges,g.positions,{showWeights:true});
    function render() {
        const s = steps[index];
        const previous = steps[index-1];
        renderCode(s, previous);
        renderer.setState({inTree:s.inTree, selectedEdges:edgeIds(s.treeEdges), candidateEdges:edgeIds(s.candidateEdges), currentVertex:s.currentVertex, key:s.key, keys:s.key});
        el("trace-counter").textContent = `Step ${index+1} / ${steps.length}`;
        el("trace-cost").textContent = s.totalWeight;
        el("trace-visited").textContent = `${s.inTree.filter(Boolean).length} / ${g.n}`;
        let message = s.message;
        if(s.type === "start") message = `Initialize ${name(s.currentVertex)} with key 0; all other keys are infinity.`;
        if(s.type === "add") {
            const v = s.currentVertex;
            message = `Extract ${name(v)} with key ${keyText(s.key[v])}. ` + (s.parent[v] < 0 ? "Start the tree. " : `Add edge ${name(s.parent[v])}–${name(v)}. `);
            const changes = s.key.map((k,i)=>previous && k !== previous.key[i] ? `${name(i)}: ${keyText(previous.key[i])} → ${keyText(k)} (parent ${name(s.parent[i])})` : null).filter(Boolean);
            message += changes.length ? "Improved keys: " + changes.join("; ") + "." : "No neighbor keys improved.";
        }
        if(s.type === "skip") message = `Discard an outdated queue entry for ${name(s.currentVertex)}. No edge is added and the cost is unchanged.`;
        el("lesson-graph-status").textContent = message;
        el("trace-table").innerHTML = s.key.map((k,i)=>`<tr><td>${name(i)}</td><td>${keyText(k)}</td><td>${name(s.parent[i])}</td><td>${s.inTree[i]?"Yes":"No"}</td></tr>`).join("");
        el("trace-queue").textContent = s.queue.length ? s.queue.map((q,i)=>`${i===0?"Heap root: ":""}(${q.key}, ${name(q.vertex)})${q.stale?" [stale]":""}`).join("  |  ") : "Empty";
        el("trace-prev").disabled = index===0;
        const next = steps[index+1];
        const needsPrediction = next && next.type === "add";
        el("trace-predict").replaceChildren();
        el("trace-feedback").textContent = needsPrediction ? (predicted.has(index) ? "Correct prediction. Continue to the next step." : "Choose the next vertex.") : "No vertex extraction to predict at this step.";
        if (needsPrediction) s.inTree.forEach((inside,v)=>{
            if(inside) return;
            const b=document.createElement("button"); b.className="btn btn-secondary"; b.textContent=name(v); b.disabled=predicted.has(index);
            b.addEventListener("click",()=>{
                const min=Math.min(...s.key.filter((k,j)=>!s.inTree[j]));
                if(Number.isFinite(min)&&s.key[v]===min){predicted.add(index);render();}
                else el("trace-feedback").textContent="Not quite. Choose an outside vertex with the smallest finite key.";
            }); el("trace-predict").appendChild(b);
        });
        el("trace-next").disabled = index===steps.length-1 || (needsPrediction && !predicted.has(index));
        activityCompleted = index===steps.length-1;
        updateCompletionButton(lesson);
    }
    el("trace-prev").addEventListener("click",()=>{if(index>0){index--;render();}});
    el("trace-next").addEventListener("click",()=>{if(index<steps.length-1){index++;render();}});
    el("trace-reset").addEventListener("click",()=>{index=0;predicted.clear();render();});
    render();
}

function setupCodeWalkthrough(lesson) {
    const el = id => document.getElementById(id);
    let index=0, solved=false;
    const seen=new Set();
    function render(){
        seen.add(index);
        const [title, explanation, source]=lesson.sections[index];
        el("code-title").textContent=title;
        el("code-explanation").textContent=explanation;
        el("code-source").textContent=source;
        el("code-counter").textContent=`Section ${index+1} / ${lesson.sections.length}`;
        el("code-prev").disabled=index===0;
        el("code-next").disabled=index===lesson.sections.length-1;
        activityCompleted=solved && seen.size===lesson.sections.length;
        updateCompletionButton(lesson);
    }
    el("code-prev").onclick=()=>{if(index>0){index--;render();}};
    el("code-next").onclick=()=>{if(index<lesson.sections.length-1){index++;render();}};
    ["w > key[v]", "!inTree[v] && w < key[v]", "inTree[v] && w < key[v]"].forEach((choice,i)=>{
        const b=document.createElement("button"); b.className="btn btn-secondary"; b.textContent=choice;
        b.onclick=()=>{solved=i===1;el("code-feedback").textContent=solved?"Correct! Improve only an outside vertex with a cheaper edge.":"Try again: check both visited status and edge weight.";render();};
        el("code-choices").appendChild(b);
    });
    render();
}

// Optional graph playground; independent of lesson progress.
function installPlayground() {
    const button = document.createElement('button');
    button.className = 'btn btn-secondary';
    button.textContent = 'Graph Playground';
    button.style.margin = '12px';
    lessonLinks[lessonLinks.length - 1].after(button);
    button.addEventListener('click', showPlayground);
}
function showPlayground() {
    lessonLinks.forEach(b => { b.classList.remove('active'); b.removeAttribute('aria-current'); });
    lessonMain.innerHTML = `<section class="panel"><div class="lesson-meta">OPTIONAL ACTIVITY</div><h1>Graph Playground</h1><p>Create an undirected weighted graph and explore Prim from any starting vertex. Each edge is entered as two vertex numbers and an integer weight.</p>
    <label for="pg-n">Number of vertices (1–12)</label><input id="pg-n" type="number" min="1" max="12" value="4" style="display:block;margin:8px 0;padding:8px">
    <label for="pg-start">Starting vertex (0-based)</label><input id="pg-start" type="number" min="0" value="0" style="display:block;margin:8px 0;padding:8px">
    <label for="pg-edges">Edges: u v weight (one per line)</label><textarea id="pg-edges" rows="7" style="display:block;width:100%;box-sizing:border-box;padding:10px;font-family:monospace">0 1 4\n0 2 2\n1 2 1\n1 3 5\n2 3 3</textarea>
    <p><button class="btn btn-primary" id="pg-run">Run Prim</button> <button class="btn btn-secondary" id="pg-home">Return Home</button></p><p id="pg-error" role="alert"></p></section>
    <section class="panel"><h2>Execution</h2><div id="pg-graph"></div><p>Tree edges are highlighted; the selected edges are also listed below for non-colour identification.</p><p id="pg-summary" role="status"></p><p id="pg-status" aria-live="polite"></p><p id="pg-selected"></p><p id="pg-queue"></p><button class="btn btn-secondary" id="pg-reset" disabled>Reset</button> <button class="btn btn-secondary" id="pg-prev" disabled>Previous</button> <button class="btn btn-primary" id="pg-next" disabled>Next Step</button></section>`;
    const el = id => document.getElementById(id);
    let steps = [], index = 0, edges = [], renderer;
    function render() {
        const s = steps[index];
        const ids = list => edges.map((e,i)=>i).filter(i=>list.some(t=>t.weight===edges[i][2]&&((t.u===edges[i][0]&&t.v===edges[i][1])||(t.v===edges[i][0]&&t.u===edges[i][1]))));
        renderer.setState({inTree:s.inTree,selectedEdges:ids(s.treeEdges),candidateEdges:ids(s.candidateEdges),currentVertex:s.currentVertex,key:s.key,keys:s.key});
        el('pg-status').textContent = `Step ${index+1}/${steps.length}: ${s.message} | Running weight: ${s.totalWeight}`;
        el('pg-selected').textContent = 'Selected edges: '+(s.treeEdges.map(t=>`${t.u}–${t.v} (${t.weight})`).join(', ')||'None');
        el('pg-queue').textContent = 'Priority queue: '+(s.queue.map(q=>`(${q.key}, ${q.vertex})${q.stale?' [stale]':''}`).join(', ')||'Empty');
        el('pg-prev').disabled=index===0; el('pg-next').disabled=index===steps.length-1; el('pg-reset').disabled=false;
    }
    function run() {
        try {
            const n=Number(el('pg-n').value), start=Number(el('pg-start').value);
            if(!el('pg-n').value||!Number.isInteger(n)||n<1||n>12) throw Error('Enter a vertex count from 1 to 12.');
            if(!el('pg-start').value||!Number.isInteger(start)||start<0||start>=n) throw Error('Starting vertex must be between 0 and '+(n-1)+'.');
            const seen=new Set();
            const parsed=el('pg-edges').value.split(/\r?\n/).filter(l=>l.trim()).map((line,i)=>{
                const tokens=line.trim().split(/\s+/), [u,v,w]=tokens.map(Number);
                if(tokens.length!==3||!tokens.every(t=>/^-?\d+$/.test(t))||![u,v,w].every(Number.isSafeInteger)||u<0||v<0||u>=n||v>=n||u===v||Math.abs(w)>1000000) throw Error('Invalid edge on nonblank line '+(i+1)+'. Use distinct valid vertices and integer weights within ±1,000,000.');
                const key=[Math.min(u,v),Math.max(u,v)].join(','); if(seen.has(key)) throw Error('Duplicate edge: '+key); seen.add(key); return [u,v,w];
            });
            const result=prim(n,parsed,start,true);
            edges=parsed; steps=result.steps; index=0;
            const positions=Array.from({length:n},(_,i)=>({x:350+250*Math.cos(2*Math.PI*i/n-Math.PI/2),y:200+145*Math.sin(2*Math.PI*i/n-Math.PI/2),label:String(i)}));
            el('pg-graph').replaceChildren(); renderer=new GraphRenderer('#pg-graph'); renderer.setGraph(n,edges,positions,{showWeights:true});
            el('pg-summary').textContent=`${result.connected?'Minimum spanning tree':'Minimum spanning forest'} | Final weight: ${result.totalWeight} | Edges: ${result.edgeCount} | Components: ${result.components}`;
            el('pg-error').textContent=''; render();
        } catch(error) { el('pg-error').textContent=error.message; }
    }
    el('pg-run').onclick=run; el('pg-home').onclick=showWelcome;
    el('pg-prev').onclick=()=>{if(index>0){index--;render();}};
    el('pg-next').onclick=()=>{if(index<steps.length-1){index++;render();}};
    el('pg-reset').onclick=()=>{index=0;render();};
    run(); window.scrollTo(0,0);
}
installPlayground();
