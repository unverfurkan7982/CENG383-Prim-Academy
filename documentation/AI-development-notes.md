
# AI Development Notes

## Project Information

Project: Prim's Academy
Developer: Furkan Ünver
Team size: 1
AI tool: ChatGPT (GPT-6.2)
Development started: December 24, 2026

## Development Session 1

### Project Planning

- Reviewed the assignment requirements with ChatGPT.
- Selected a web application using HTML, CSS and JavaScript.
- Selected SVG for graph visualization.
- Selected Node.js for independent command-line testing.
- Created a private GitHub repository.

### Priority Queue

AI generated a binary min-heap priority queue.

Design decisions:
- Compare entries by key.
- Break ties using the smaller vertex number.
- Allow repeated vertex entries.
- Provide queue snapshots for visualization.

Verification:
- Executed eight unit tests on the local computer.
- All eight tests passed.

### Prim Implementation

AI generated the Prim implementation with:
- Adjacency lists.
- Key and parent arrays.
- An inTree array.
- A binary min-heap priority queue.
- Stale-entry handling.
- Disconnected graph support.
- Optional step recording.
- Command-line graph parsing.

Verification:
- T1 returned weight 24, edges 6, connected yes.
- A simple independent graph returned weight 6,
  edges 3, connected yes.

### Correctness and Performance Testing

AI generated the test graph generator and automated
test runner.

The developer executed all tests locally using
Node.js v24.18.1 on Windows.

Results:
- Mandatory tests: 10/10 passed.
- Additional tests: 2/2 passed.
- Failed graph tests: 0.
- T10 execution time: 0.7265 seconds.
- Required time limit: 5 seconds.

Actual results are stored in tests/results.txt.

### AI Mistakes

No implementation failures have been identified
during the executed tests so far.

Further review and testing will continue.

### Evidence

- Original ChatGPT development conversation.
- Git commit history.
- tests/testPriorityQueue.js
- tests/results.txt
- generateTests.js
- runTests.js