
// Binary min-heap priority queue.
// Each entry contains a key and a vertex.

class PriorityQueue {
    constructor() {
        this.heap = [];
    }

    // Return the number of entries.
    size() {
        return this.heap.length;
    }

    // Check whether the queue is empty.
    isEmpty() {
        return this.heap.length === 0;
    }

    // Compare entries by key, then by vertex.
    compare(a, b) {
        if (a.key !== b.key) {
            return a.key - b.key;
        }

        return a.vertex - b.vertex;
    }

    // Exchange two entries.
    swap(i, j) {
        [this.heap[i], this.heap[j]] =
            [this.heap[j], this.heap[i]];
    }

    // Insert a new entry.
    push(key, vertex) {
        this.heap.push({ key, vertex });
        this.bubbleUp(this.heap.length - 1);
    }

    // Return the minimum entry without removing it.
    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.heap[0];
    }

    // Remove and return the minimum entry.
    pop() {
        if (this.isEmpty()) {
            return null;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const minimum = this.heap[0];

        this.heap[0] = this.heap.pop();

        this.bubbleDown(0);

        return minimum;
    }

    // Move an entry upward until heap order is restored.
    bubbleUp(index) {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (
                this.compare(
                    this.heap[index],
                    this.heap[parent]
                ) >= 0
            ) {
                break;
            }

            this.swap(index, parent);
            index = parent;
        }
    }

    // Move an entry downward until heap order is restored.
    bubbleDown(index) {
        const length = this.heap.length;

        while (true) {
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            let smallest = index;

            if (
                left < length &&
                this.compare(
                    this.heap[left],
                    this.heap[smallest]
                ) < 0
            ) {
                smallest = left;
            }

            if (
                right < length &&
                this.compare(
                    this.heap[right],
                    this.heap[smallest]
                ) < 0
            ) {
                smallest = right;
            }

            if (smallest === index) {
                break;
            }

            this.swap(index, smallest);
            index = smallest;
        }
    }

    // Return a copy of the queue for visualization.
    snapshot() {
        return this.heap.map(entry => ({ ...entry }));
    }
}

// Export for Node.js command-line testing.
if (
    typeof module !== "undefined" &&
    module.exports
) {
    module.exports = PriorityQueue;
}