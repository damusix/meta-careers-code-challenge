import { describe, it, expect } from 'vitest';

const test1 = {

    N: 10,
    K: 1,
    M: 2,
    S: [2, 6],
    Answer: 3
}

const test2 = {

    N: 15,
    K: 2,
    M: 3,
    S: [11, 6, 14],
    Answer: 1
}

const emptySeating = {

    N: 10,
    K: 1,
    M: 0,
    S: [],
    Answer: 5
}

// ====================
// Challenge: Cafeteria
// ====================

describe('Cateria', () => {
    it('Should return the answer for test 1', () => {
        const result = getMaxAdditionalDinersCount(test1.N, test1.K, test1.M, test1.S);
        expect(result).toBe(test1.Answer);
    });

    it('Should return the answer for test 2', () => {
        const result = getMaxAdditionalDinersCount(test2.N, test2.K, test2.M, test2.S);
        expect(result).toBe(test2.Answer);
    });

    it('Should return the answer for empty seating', () => {
        const result = getMaxAdditionalDinersCount(emptySeating.N, emptySeating.K, emptySeating.M, emptySeating.S);
        expect(result).toBe(emptySeating.Answer);
    });
});

// ====================
// Implementation
// ====================

function getMaxAdditionalDinersCount(N, K, M, S) {

    const MAX_N = 10 ** 15;
    const MAX_M = 5 * (10 ** 5);

    if (N < 1) (N = 1);
    if (N > MAX_N) (N = MAX_N);

    if (M < 1) (M = 1);
    if (M > MAX_M) (M = MAX_M);

    if (S.length < 1) return Math.floor(N / (K + 1)); // Empty seating
    if (S.length > N) (S.length = N); // trim additional

    if (M > N) (M = N);

    const exists = {}; // current seating
    const potential = {}; // potential seating

    S.forEach((idx) => (exists[idx - 1] = true));

    const checkIdx = Array.from({ length: K }).map((_, i) => i + 1);
    let seatsLeft = 0;
    let seatIdx = 0;

    const tbl = [];

    while (seatIdx < N) {

        if (exists[seatIdx]) {

            seatIdx++;
            continue;
        }

        // [0,0,0,0,0,1,0,0,0,0,1,0,0,1,0] ---> existing
        // [1,0,0,0,0,x,0,0,0,0,x,0,0,x,0] ---> potential

        // Check if space is filled, sliding window
        const spaceFilled = checkIdx.some(
            (i) => (
                exists[i + seatIdx] ||
                exists[-i + seatIdx] ||
                potential[i + seatIdx] ||
                potential[-i + seatIdx]
            )
        );


        if (!spaceFilled) {

            seatsLeft++;
            potential[seatIdx] = true;
        }

        tbl.push({
            seatIdx,
            spaceFilled,
            seatsLeft,
            potential: !!potential[seatIdx]
        });

        seatIdx++;
    }

    return seatsLeft;
}
