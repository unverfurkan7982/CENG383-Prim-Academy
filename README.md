# Prim's Academy

## Project Overview

Prim's Academy is an interactive educational web application designed to teach minimum spanning trees (MSTs) and Prim's algorithm to beginners through visual explanations, interactive graph activities, algorithm simulations and knowledge checks.

This application was developed for the CENG383 Project II assignment.

## Developer

- Name: Furkan Ünver
- Team size: 1

## Technologies

- HTML
- CSS
- JavaScript
- SVG
- Node.js

## System Requirements

- Windows 11
- Google Chrome (recommended)
- Microsoft Edge (also tested)
- Node.js and npm

The application was developed and tested using Node.js v24.18.1.

## Running the Application

Open a terminal in the project directory and execute:

```bash
npm start
```

Open the following address in your browser:

```text
http://127.0.0.1:3000
```

No additional third-party packages are required.

To stop the local server, press `Ctrl + C` in the terminal.

## Educational Stages

The application consists of six sequential educational stages.

| Stage | Title | Learning Objective |
|---|---|---|
| 1 | Introduction to Graphs | Understand vertices, edges and connectivity. |
| 2 | Weights and Spanning Trees | Understand edge weights, cycles and spanning trees. |
| 3 | The MST Problem | Construct a minimum spanning tree manually. |
| 4 | Prim's Idea | Understand the greedy selection rule and why incorrect alternatives fail. |
| 5 | Prim Step by Step | Explore keys, parents, candidate edges and priority queue operations. |
| 6 | From Idea to Code | Understand the JavaScript implementation and its complexity. |

Each stage includes a knowledge check. Learners must complete the required activities and correctly answer the questions before unlocking the next stage.

The application contains 23 quiz questions in total.

## Main Features

- Interactive SVG graph visualizations.
- Manual spanning tree construction.
- Automatic connectivity and cycle detection.
- Minimum spanning tree validation.
- Interactive greedy edge selection.
- Counterexample demonstrating an incorrect greedy strategy.
- Step-by-step Prim algorithm simulation.
- Next-vertex prediction with immediate feedback.
- Key, parent and visited-vertex tables.
- Priority queue visualization and stale-entry detection.
- Synchronized algorithm execution and source code excerpts.
- Interactive code walkthrough.
- Sequential lesson unlocking.
- Automatic progress saving using browser localStorage.

## Graph Playground

The optional Graph Playground allows users to create their own weighted, undirected graphs and execute Prim's algorithm.

Users can:

- Create graphs containing 1–12 vertices.
- Enter custom edges and integer weights.
- Select any valid starting vertex.
- Explore individual algorithm steps.
- Inspect selected edges and priority queue entries.
- Use negative and zero edge weights.
- Explore disconnected graphs and minimum spanning forests.

Invalid input, duplicate edges and self-loops are rejected.

## Prim's Algorithm Implementation

The algorithm is implemented independently of the graphical interface in `prim.js`.

The implementation uses:

- An adjacency list.
- A binary min-heap priority queue.
- Key and parent arrays.
- Visited-vertex tracking.
- Lazy deletion of outdated priority queue entries.

For connected graphs, the algorithm produces a minimum spanning tree. For disconnected graphs, it produces a minimum spanning forest.

Algorithm execution snapshots can be enabled for educational visualization or disabled for performance testing.

### Complexity

Let n represent the number of vertices and m represent the number of edges.

Without recording execution snapshots:

- Time complexity: O(n + m log(m+1)).
- Space complexity: O(n + m).

For simple connected graphs with at least two vertices, the time complexity is commonly expressed as O(m log n).

## Command-Line Execution

The Prim algorithm can be executed independently of the web application.

Example:

```bash
node prim.js tests/T1.txt
```

### Input Format

The first line contains the number of vertices and edges:

```text
n m
```

Each following line represents an undirected weighted edge:

```text
u v w
```

Vertices are numbered from 0 to n-1.

Example:

```text
4 5
0 1 4
0 2 2
1 2 1
1 3 5
2 3 3
```

Expected output:

```text
weight 6  edges 3  connected yes
```

The command-line implementation starts from vertex 0.

## Testing

### Generate Test Graphs

```bash
node generateTests.js
```

### Run Algorithm Correctness and Performance Tests

```bash
node runTests.js
```

### Run Priority Queue Unit Tests