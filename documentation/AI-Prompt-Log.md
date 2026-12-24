# AI Prompt Log

## Project Information

- Project: Prim's Academy
- Developer: Furkan Ünver
- Team size: 1
- AI tool: ChatGPT
- Model: GPT-6.2
- Development date: December 24, 2026

## Purpose

This document summarizes the AI-assisted development process, including the purposes of prompts, AI contributions, verification methods and development outcomes.

The original ChatGPT conversation provides the primary evidence of the AI interactions.

The entries below are summaries of the development requests, not verbatim quotations unless explicitly indicated.

## Prompt 1 – Project Planning

**Request:** Review the assignment requirements and provide step-by-step development guidance for an individual developer.

**AI contribution:** Proposed the project architecture, technologies, development stages and testing strategy.

**Developer verification:** Confirmed the available development tools and established the project repository.

**Outcome:** A structured development plan was established.

## Prompt 2 – Development Environment

**Request:** Guide the creation of the project structure and configure the development environment.

**AI contribution:** Provided file organization, terminal commands and GitHub instructions.

**Developer verification:** Executed the commands locally and verified Node.js, npm and Git installations.

**Outcome:** The development environment was successfully configured.

## Prompt 3 – Priority Queue Implementation

**Request:** Implement a priority queue suitable for Prim's algorithm.

**AI contribution:** Generated a binary min-heap supporting key-based ordering, repeated vertex entries and queue snapshots.

**Developer verification:** Executed eight priority queue unit tests.

**Outcome:** All eight tests passed.

## Prompt 4 – Prim Algorithm Implementation

**Request:** Implement Prim's algorithm independently of the graphical interface.

**AI contribution:** Generated the algorithm using adjacency lists, key and parent arrays, visited flags, a priority queue and lazy deletion.

The implementation also included disconnected graph support and optional execution snapshots.

**Developer verification:** Executed command-line tests and compared the results with expected MST weights and edge counts.

**Outcome:** The algorithm produced the expected results.

## Prompt 5 – Automated Testing

**Request:** Create the required test graphs and an automated correctness and performance testing system.

**AI contribution:** Generated the test graph generator and automated test runner.

**Developer verification:** Executed the tests locally and examined the output.

**Outcome:** All 12 algorithm tests passed. The initial large-graph test completed in 0.7265 seconds.

## Prompt 6 – Application Interface

**Request:** Create an interactive educational web application for teaching Prim's algorithm.

**AI contribution:** Generated HTML, CSS, JavaScript and SVG-based visualization components.

**Developer verification:** Started the application locally and inspected the interface.

**Outcome:** The educational application became operational.

## Prompt 7 – Introduction to Graphs

**Request:** Implement the first educational stage.

**AI contribution:** Generated graph explanations, an interactive four-city example and three quiz questions.

**Developer verification:** Tested graph interactions and lesson navigation.

**Outcome:** Stage 1 was completed.

## Prompt 8 – Weights and Spanning Trees

**Request:** Implement an interactive spanning tree activity.

**AI contribution:** Generated weighted graph explanations, edge selection functionality, connectivity checking and cycle detection.

**Developer verification:** Tested the activity and executed spanning tree validation tests.

**Outcome:** Stage 2 was completed.

## Prompt 9 – Minimum Spanning Tree Problem

**Request:** Implement an activity requiring learners to construct a minimum spanning tree.

**AI contribution:** Created a seven-vertex weighted graph and feedback distinguishing optimal and nonoptimal spanning trees.

**Developer verification:** Tested manual edge selection and MST validation.

**Outcome:** Stage 3 was completed.

## Prompt 10 – Prim's Greedy Strategy

**Request:** Teach the greedy selection rule through an interactive activity.

**AI contribution:** Generated candidate-edge selection logic and feedback for incorrect choices.

**Developer verification:** Tested valid and invalid edge selections.

**Outcome:** Stage 4 was completed.

## Prompt 11 – Algorithm Execution Visualization

**Request:** Visualize the execution of the actual Prim algorithm.

**AI contribution:** Generated step navigation, selected-edge visualization, key and parent tables, and priority queue displays.

**Developer verification:** Tested the execution controls and displayed algorithm states.

**Outcome:** Stage 5 was implemented and subsequently improved to satisfy the assignment requirements.

## Prompt 12 – Code Walkthrough

**Request:** Explain how the educational algorithm corresponds to the JavaScript implementation.

**AI contribution:** Created a seven-section code walkthrough, code-completion activity and complexity explanations.

**Developer verification:** Tested the walkthrough and course completion functionality.

**Outcome:** Stage 6 was completed.

## Prompt 13 – Assignment Requirement Review

**Request:** Review the completed application against the mandatory assignment requirements.

**AI contribution:** Identified missing or incomplete educational features, including an explicit incorrect greedy strategy example, next-vertex prediction and synchronized source code excerpts.

**Developer verification:** Installed the corrected files and tested the updated activities.

**Outcome:** The identified educational features were added.

## Prompt 14 – Graph Playground

**Request:** Add an optional feature allowing users to create and explore their own graphs.

**AI contribution:** Generated custom graph input, selectable starting vertices, input validation and execution visualization.

**Developer verification:** Tested connected graphs, disconnected graphs, alternative starting vertices and invalid inputs.

**Outcome:** All tested playground scenarios worked successfully.

## Prompt 15 – Final Software Testing

**Request:** Perform final correctness, performance and browser compatibility verification.

**AI contribution:** Provided testing commands and verification instructions.

**Developer verification:** Executed the algorithm tests and spanning tree tests locally and tested the application in Chrome and Edge.

**Outcome:** All 12 algorithm tests and nine spanning tree tests passed. The final large-graph execution time was 0.8082 seconds.

Together with the eight previously passed priority queue tests, the cumulative result was 29 successful tests.

## Prompt 16 – Lecture Material Verification

**Request:** Compare the educational application with the CENG383 lecture materials.

**AI contribution:** Reviewed graph definitions, spanning tree properties, Prim's algorithm, priority queue operations, complexity and quiz answers.

**Developer verification:** Installed the educational corrections and confirmed that the application worked.

**Outcome:** All 23 quiz answers were verified, and two educational explanation issues were corrected.

## Prompt 17 – Educational Corrections

**Original user prompt:**

"Tried to change the four cities to seven cities but the site stayed the same. Also not sure how to fix other thing you said"

**AI contribution:** Prepared a replacement lessons.js file correcting the Stage 3 city count and the Stage 6 priority queue complexity explanation.

**Developer verification:** Replaced the file and tested the application.

**Outcome:** The developer confirmed that everything worked.

## Prompt 18 – Learner Testing Limitation

**Original user prompt:**

"I don't have anyone I can test the site"

**Follow-up prompt:**

"I can't find anyone later too. Can I skip that part completely? I'm okay with not getting full points"

**AI contribution:** Explained the assignment limitation and recommended transparently documenting the absence of learner testing.

**Developer decision:** Skip formal learner testing and continue with the remaining assignment requirements.

**Outcome:** No participant information, learner scores or feedback were fabricated.

## Prompt 19 – Project Documentation

**Request:** Complete the project README and AI development documentation.

**AI contribution:** Prepared installation instructions, application descriptions, test summaries, development records and known limitations.

**Developer verification:** Reviewed and integrated the documentation into the project repository.

**Outcome:** Project documentation was expanded to reflect the completed implementation and testing.

## AI Usage Assessment

AI was used extensively during this project, particularly for source code generation, educational content, test development, debugging and documentation.

The developer provided project requirements, executed the generated code, reported observed problems, verified corrections and made final project decisions.

AI-generated output was not automatically assumed to be correct. Software testing, assignment requirement reviews and lecture material comparisons were used to identify and correct issues.

## Evidence and Verification

Supporting evidence includes:

- Original ChatGPT development conversation.
- Git commit history.
- Application source files.
- Automated test scripts.
- tests/results.txt.
- Browser testing observations.
- AI-development-notes.md.
- CENG383 lecture materials.

This document is a retrospective summary of the AI-assisted development process. It does not replace the original conversation records.