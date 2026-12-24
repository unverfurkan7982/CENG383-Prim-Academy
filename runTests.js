const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { performance } = require("node:perf_hooks");

// Expected results from the assignment and custom tests.
const tests = [
    ["T1", 24, 6, "yes"],
    ["T2", 17, 4, "yes"],
    ["T3", 55, 9, "yes"],
    ["T4", 15, 4, "yes"],
    ["T5", 0, 0, "yes"],
    ["T6", 12, 4, "no"],
    ["T7", 3, 3, "yes"],
    ["T8", -3, 3, "yes"],
    ["T9", 6995, 999, "yes"],
    ["T10", 26733205, 99999, "yes"],
    ["T11", 0, 0, "no"],
    ["T12", 6, 3, "yes"]
];

const results = [];

let passed = 0;

function print(message = "") {
    console.log(message);
    results.push(message);
}

print("PRIM'S ACADEMY - CORRECTNESS TESTS");
print("=================================");
print(`Date: ${new Date().toISOString()}`);
print(`Node.js: ${process.version}`);
print(`Platform: ${process.platform}`);
print("");


// Execute every test independently.
for (const [name, weight, edgeCount, connected] of tests) {

    const filename = path.join(
        __dirname,
        "tests",
        `${name}.txt`
    );

    const expected =
        `weight ${weight} ` +
        `edges ${edgeCount} ` +
        `connected ${connected}`;

    const startTime = performance.now();

    const execution = spawnSync(
        process.execPath,
        [
            path.join(__dirname, "prim.js"),
            filename
        ],
        {
            encoding: "utf8",
            timeout: 30000
        }
    );

    const endTime = performance.now();

    const elapsedSeconds =
        (endTime - startTime) / 1000;

    const actual = (execution.stdout || "").trim();

    const correct =
        execution.status === 0 &&
        actual === expected;

    const performancePassed =
        name !== "T10" || elapsedSeconds < 5;

    const success = correct && performancePassed;

    if (success) {
        passed++;
    }

    print(`${name}: ${success ? "PASS" : "FAIL"}`);
    print(`  Expected: ${expected}`);
    print(`  Actual:   ${actual}`);
    print(`  Time:     ${elapsedSeconds.toFixed(4)} s`);

    if (execution.error) {
        print(`  Error: ${execution.error.message}`);
    }

    if (execution.stderr) {
        print(`  Error: ${execution.stderr.trim()}`);
    }

    if (name === "T10") {
        print(
            "  Performance requirement (< 5 s): " +
            (performancePassed ? "PASS" : "FAIL")
        );
    }

    print("");
}


// Final test summary.
print("=================================");
print(`Passed: ${passed}/${tests.length}`);
print(`Failed: ${tests.length - passed}`);

if (passed === tests.length) {
    print("All correctness tests passed.");
} else {
    print("Some tests failed. Review the results.");
    process.exitCode = 1;
}


// Save actual test results for the report.
const outputPath = path.join(
    __dirname,
    "tests",
    "results.txt"
);

fs.writeFileSync(
    outputPath,
    results.join("\n") + "\n"
);

console.log("\nResults saved to tests/results.txt");