# AI Mistakes and Corrections

## Project Information

- Project: Prim's Academy
- Developer: Furkan Ünver
- AI tool: ChatGPT (GPT-6.2)
- Date: December 24, 2026

## Introduction

AI-generated code and educational content were reviewed throughout the development process. Although the core Prim algorithm passed its correctness tests, several mistakes and incomplete features were identified in the educational application.

This document records the problems, discovery methods, corrections and verification results.

## Mistake 1 – Insufficient Number of Vertices in Stage 5

### Original Problem

The initial AI-generated step-by-step Prim visualization used a graph containing only four vertices.

The assignment required a graph containing at least seven vertices for this educational stage.

### Discovery

The initial implementation was compared with the mandatory assignment requirements.

The review revealed that the example did not satisfy the minimum graph size.

### Correction

The four-vertex graph was replaced with a seven-vertex weighted graph containing eleven edges.

The visualization was updated to support the larger example.

### Verification

The updated visualization was executed locally.

The algorithm produced a minimum spanning tree containing six edges with a total weight of 17.

### Lesson Learned

Functionally correct code does not necessarily satisfy every assignment requirement. Generated implementations must also be checked against the original specification.

## Mistake 2 – Missing Interactive Vertex Prediction

### Original Problem

The initial Stage 5 visualization allowed learners to observe Prim's algorithm by advancing through recorded execution steps.

However, learners were not required to predict the next selected vertex.

This made the activity primarily observational rather than interactive.

### Discovery

The educational activity was reviewed against the assignment's requirement for learner participation and feedback.

### Correction

A next-vertex prediction mechanism was implemented.

Learners must select an unvisited vertex with the smallest finite key before advancing to the relevant algorithm step.

Incorrect predictions produce feedback, while correct predictions unlock the next step.

### Verification

The developer tested the updated Stage 5 activity and confirmed that the application worked successfully.

### Lesson Learned

An algorithm animation alone is not necessarily an effective interactive teaching activity. Learners should actively apply the concepts being taught.

## Mistake 3 – Missing Incorrect Greedy Strategy Example

### Original Problem

The initial Stage 4 lesson explained the correct greedy selection rule but did not explicitly demonstrate why an alternative greedy rule could fail.

The assignment required at least one example of an incorrect strategy.

### Discovery

The omission was identified during the mandatory requirement review.

### Correction

A counterexample was added using four vertices and the following weighted edges:

| Edge | Weight |
|---|---:|
| AB | 1 |
| AC | 2 |
| BC | 10 |
| BD | 3 |
| CD | 4 |

The incorrect strategy selects the cheapest edge from only the most recently visited vertex.

Starting from A, this strategy selects:

A → B → D → C

Total weight = 1 + 3 + 4 = 8.

Prim's algorithm instead selects:

AB, AC and BD.

Total weight = 1 + 2 + 3 = 6.

The example demonstrates why Prim must consider the entire boundary of the current tree rather than only the last visited vertex.

### Verification

The two resulting tree weights were checked manually.

The developer installed the updated lesson and confirmed that the application worked.

### Lesson Learned

Educational explanations should demonstrate common misconceptions in addition to presenting the correct algorithm.

## Mistake 4 – Missing Synchronized Source Code

### Original Problem

The initial algorithm visualization displayed execution steps, graph states and priority queue information.

However, the actual implementation excerpts were not synchronized with the displayed execution steps.

### Discovery

The assignment requirement review identified that the connection between algorithm execution and source code was incomplete.

### Correction

Stage 5 was updated to display relevant excerpts from prim.js according to the current execution state.

The synchronized excerpts cover:

- Initialization.
- Starting vertex insertion.
- Priority queue extraction.
- Stale-entry handling.
- Adding vertices and parent edges.
- Updating keys and parents.
- Algorithm completion.

Line numbers were included to help learners locate the corresponding implementation.

### Verification

The updated excerpts were reviewed against the algorithm implementation.

The developer installed the corrected files and confirmed that the application continued to work.

### Lesson Learned

A separate code explanation is useful, but synchronizing code with execution makes the relationship between theory and implementation clearer.

## Mistake 5 – Incorrect Number of Cities in Stage 3 Instructions

### Original Problem

The Stage 3 activity contained the following instruction:

"Connect all four cities without creating a cycle."

However, the graph contained seven cities.

The instruction had been retained from the earlier four-city activity.

### Discovery

The inconsistency was discovered during the final educational content review of lessons.js.

The graph definition, required edge count and written instructions were compared.

### Correction

The instruction was changed to:

"Connect all seven cities without creating a cycle."

The Stage 2 instruction was left unchanged because that activity correctly contains four cities.

### Verification

The developer installed the corrected lessons.js file and checked the updated application.

The developer confirmed that both stages displayed the appropriate instructions.

### Lesson Learned

Reusing educational content can introduce inconsistencies. Written instructions must be checked against the actual data and interface.

## Mistake 6 – Incomplete Priority Queue Complexity Explanation

### Original Problem

The original Stage 6 explanation stated that the implementation performed at most O(m) priority queue pushes and pops.

This bound is appropriate for connected graphs with at least two vertices but does not fully describe the implementation's support for disconnected graphs and isolated vertices.

### Discovery

The explanation was reviewed during the lecture material verification process.

The review considered how the implementation initializes each disconnected component.

### Correction

The explanation was updated to account for both vertices and edges.

The corrected complexity statements are:

- Priority queue operations: O(n + m).
- Time complexity: O(n + m log(m+1)).
- Space complexity: O(n + m), without recording execution snapshots.

Each connected component requires an initial priority queue insertion. Additional insertions occur when better connecting edges are discovered.

The original runtime and space complexity formulas did not require modification.

### Verification

The corrected explanation was reviewed against the algorithm's component-processing and priority queue logic.

The developer installed the corrected educational file and confirmed that the application continued to work.

### Lesson Learned

Complexity explanations must account for every supported input category, including disconnected graphs and isolated vertices.

## Summary

| Mistake | Category | Discovery Method | Status |
|---|---|---|---|
| Insufficient graph size | Assignment requirement | Specification review | Corrected |
| Missing vertex prediction | Educational interaction | Requirement review | Corrected |
| Missing incorrect greedy strategy | Educational content | Requirement review | Corrected |
| Missing synchronized code | Educational visualization | Requirement review | Corrected |
| Incorrect city count | Instructional accuracy | Source code review | Corrected |
| Incomplete complexity explanation | Algorithm analysis | Lecture verification | Corrected |

## Overall Assessment

The identified mistakes primarily concerned educational content, interaction design and compliance with assignment requirements.

No core algorithm correctness failure was observed in the executed graph tests.

The development process demonstrated that AI-generated output requires independent verification. Successful execution alone does not establish that an application is educationally accurate or fully compliant with its requirements.

The developer used automated testing, manual application testing, source code inspection, assignment requirement reviews and lecture material comparisons to identify and correct problems.

## Verification Limitation

Formal testing with beginner learners was not conducted because suitable participants were unavailable.

Consequently, the corrections were verified through technical and educational reviews rather than measured improvements in real learner performance.

## Supporting Evidence

- Original ChatGPT development conversation.
- Git commit history.
- lessons.js.
- app.js.
- prim.js.
- tests/results.txt.
- AI-development-notes.md.
- AI-Prompt-Log.md.
- CENG383 lecture materials.