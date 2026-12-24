
// ==========================================
// PRIM'S ACADEMY
// Reusable SVG graph visualization engine
// ==========================================

class GraphRenderer {

    constructor(container, options = {}) {

        this.container =
            typeof container === "string"
                ? document.querySelector(container)
                : container;

        if (!this.container) {
            throw new Error("Graph container not found.");
        }

        this.width = options.width || 700;
        this.height = options.height || 400;
        this.nodeRadius = options.nodeRadius || 23;

        this.vertices = [];
        this.edges = [];

        this.state = {};
        this.options = {};
    }


    // Create an SVG element.
    createSVG(tag, attributes = {}) {

        const element = document.createElementNS(
            "http://www.w3.org/2000/svg",
            tag
        );

        for (const [name, value] of Object.entries(attributes)) {
            element.setAttribute(name, value);
        }

        return element;
    }


    // Generate a circular layout automatically.
    circularLayout(n) {

        const vertices = [];

        const centerX = this.width / 2;
        const centerY = this.height / 2;

        const radiusX = this.width * 0.36;
        const radiusY = this.height * 0.34;

        for (let i = 0; i < n; i++) {

            const angle =
                (2 * Math.PI * i) / n - Math.PI / 2;

            vertices.push({
                id: i,
                label: String(i),
                x: n === 1
                    ? centerX
                    : centerX + radiusX * Math.cos(angle),

                y: n === 1
                    ? centerY
                    : centerY + radiusY * Math.sin(angle)
            });
        }

        return vertices;
    }


    // Load a graph.
    setGraph(n, edges, positions = null, options = {}) {

        this.options = {
            showWeights: true,
            onVertexClick: null,
            onEdgeClick: null,
            ...options
        };

        this.vertices = positions
            ? positions.map((position, index) => ({
                id: index,
                label: String(index),
                ...position
            }))
            : this.circularLayout(n);

        this.edges = edges.map(([u, v, weight], index) => ({
            id: index,
            u,
            v,
            weight
        }));

        this.state = {
            inTree: [],
            treeEdges: [],
            candidateEdges: [],
            selectedEdges: [],
            currentVertex: null,
            key: []
        };

        this.render();
    }


    // Update the displayed algorithm state.
    setState(state) {

        this.state = {
            ...this.state,
            ...state
        };

        this.render();
    }


    // Compare undirected weighted edges.
    sameEdge(a, b) {

        const sameEndpoints =
            (a.u === b.u && a.v === b.v) ||
            (a.u === b.v && a.v === b.u);

        return sameEndpoints &&
            a.weight === b.weight;
    }


    // Determine the visual state of an edge.
    getEdgeClass(edge) {

        if (
            this.state.treeEdges.some(
                item => this.sameEdge(item, edge)
            )
        ) {
            return "graph-edge tree-edge";
        }

        if (this.state.selectedEdges.includes(edge.id)) {
            return "graph-edge selected-edge";
        }

        if (
            this.state.candidateEdges.some(
                item => this.sameEdge(item, edge)
            )
        ) {
            return "graph-edge candidate-edge";
        }

        return "graph-edge";
    }


    // Determine the visual state of a vertex.
    getVertexClass(vertex) {

        let className = "graph-node";

        if (this.state.inTree[vertex.id]) {
            className += " in-tree";
        }

        if (this.state.currentVertex === vertex.id) {
            className += " current-node";
        }

        return className;
    }


    // Support mouse and keyboard interaction.
    makeInteractive(element, callback, label) {

        element.setAttribute("tabindex", "0");
        element.setAttribute("role", "button");
        element.setAttribute("aria-label", label);

        element.classList.add("graph-interactive");

        element.addEventListener("click", callback);

        element.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                callback();
            }
        });
    }


    // Draw a single edge.
    drawEdge(svg, edge) {

        const source = this.vertices[edge.u];
        const target = this.vertices[edge.v];

        if (!source || !target) {
            return;
        }

        const group = this.createSVG("g", {
            class: this.getEdgeClass(edge)
        });

        const line = this.createSVG("line", {
            x1: source.x,
            y1: source.y,
            x2: target.x,
            y2: target.y,
            class: "edge-line"
        });

        group.appendChild(line);


        // Larger invisible area for easier clicking.
        const hitArea = this.createSVG("line", {
            x1: source.x,
            y1: source.y,
            x2: target.x,
            y2: target.y,
            class: "edge-hit-area"
        });

        group.appendChild(hitArea);


        // Draw the weight label.
        if (this.options.showWeights) {

            const middleX = (source.x + target.x) / 2;
            const middleY = (source.y + target.y) / 2;

            const weightText = String(edge.weight);

            const labelWidth =
                Math.max(30, weightText.length * 9 + 14);

            const background = this.createSVG("rect", {
                x: middleX - labelWidth / 2,
                y: middleY - 13,
                width: labelWidth,
                height: 26,
                rx: 6,
                class: "edge-weight-background"
            });

            const text = this.createSVG("text", {
                x: middleX,
                y: middleY,
                class: "edge-weight-text",
                "text-anchor": "middle",
                "dominant-baseline": "central"
            });

            text.textContent = weightText;

            group.appendChild(background);
            group.appendChild(text);
        }


        // Enable edge selection when requested.
        if (typeof this.options.onEdgeClick === "function") {

            this.makeInteractive(
                group,
                () => this.options.onEdgeClick(edge),
                `Edge ${source.label} to ${target.label}, weight ${edge.weight}`
            );
        }

        svg.appendChild(group);
    }


    // Draw a single vertex.
    drawVertex(svg, vertex) {

        const group = this.createSVG("g", {
            class: this.getVertexClass(vertex)
        });


        // Highlight the current vertex.
        if (this.state.currentVertex === vertex.id) {

            const ring = this.createSVG("circle", {
                cx: vertex.x,
                cy: vertex.y,
                r: this.nodeRadius + 7,
                class: "current-node-ring"
            });

            group.appendChild(ring);
        }


        const circle = this.createSVG("circle", {
            cx: vertex.x,
            cy: vertex.y,
            r: this.nodeRadius,
            class: "node-circle"
        });

        const text = this.createSVG("text", {
            x: vertex.x,
            y: vertex.y,
            class: "node-label",
            "text-anchor": "middle",
            "dominant-baseline": "central"
        });

        text.textContent = vertex.label;

        group.appendChild(circle);
        group.appendChild(text);


        // Display key values for outside vertices.
        const keyValue = this.state.key[vertex.id];

        if (
            keyValue !== undefined &&
            !this.state.inTree[vertex.id]
        ) {

            const keyText = this.createSVG("text", {
                x: vertex.x,
                y: vertex.y + this.nodeRadius + 19,
                class: "node-key",
                "text-anchor": "middle"
            });

            keyText.textContent =
                "key = " +
                (keyValue === Infinity ? "∞" : keyValue);

            group.appendChild(keyText);
        }


        // Enable vertex selection when requested.
        if (typeof this.options.onVertexClick === "function") {

            this.makeInteractive(
                group,
                () => this.options.onVertexClick(vertex.id),
                `Vertex ${vertex.label}`
            );
        }

        svg.appendChild(group);
    }


    // Render the entire graph.
    render() {

        this.container.replaceChildren();

        const svg = this.createSVG("svg", {
            viewBox: `0 0 ${this.width} ${this.height}`,
            class: "graph-svg",
            role: "group",
            "aria-label": "Interactive graph visualization"
        });


        // Draw edges before vertices.
        for (const edge of this.edges) {
            this.drawEdge(svg, edge);
        }

        for (const vertex of this.vertices) {
            this.drawVertex(svg, vertex);
        }

        this.container.appendChild(svg);
    }
}