import { describe, it, expect } from 'vitest';

const test1 = {
    N: 5,
    C: "APABA",
    X: 1,
    Y: 2,
    Answer: 1
}

const test2 = {
    N: 5,
    C: "APABA",
    X: 2,
    Y: 3,
    Answer: 0
}

const test3 = {
    N: 8,
    C: ".PBAAP.B",
    X: 1,
    Y: 3,
    Answer: 3
}

// ====================
// Challenge: Artistic Photographs
// ====================

describe('Artistic Photographs', () => {
    it('Should return the answer for test 1', () => {
        const result = getArtisticPhotographCount(test1.N, test1.C, test1.X, test1.Y);
        expect(result).toBe(test1.Answer);
    });

    it('Should return the answer for test 2', () => {
        const result = getArtisticPhotographCount(test2.N, test2.C, test2.X, test2.Y);
        expect(result).toBe(test2.Answer);
    });

    it('Should return the answer for test 3', () => {
        const result = getArtisticPhotographCount(test3.N, test3.C, test3.X, test3.Y);
        expect(result).toBe(test3.Answer);
    });
});

// ====================
// Implementation
// ====================

/**
 * @param {number} N
 * @param {string} C
 * @param {number} X
 * @param {number} Y
 * @return {number}
 */
function getArtisticPhotographCount(N, C, X, Y) {
    // Write your code here

    const data = C.split('');
    const actors = [];
    const backdrops = [];
    const photog = [];

    let photos = 0;

    const isBetween = (_n) => {

        const n = Math.abs(_n);

        return n >= X && n <= Y
    }

    for (const l in data) {

        if (data[l] === 'A') actors.push(l);
        if (data[l] === 'B') backdrops.push(l);
        if (data[l] === 'P') photog.push(l);
    }

    const product = [];

    for (const a of actors) {

        for (const b of backdrops) {

            for (const p of photog) {

                product.push([a, b, p]);
            }
        }
    }

    for (const x of product) {

        const a = x[0];
        const b = x[1];
        const p = x[2];

        const isLeftPic = b < a && a < p;
        const isRightPic = p < a && a < b;

        // Actor must be in the middle
        if (!isLeftPic && !isRightPic) continue;

        // Check distances
        if (isBetween(a - b) && isBetween(a - p)) photos++;
    }

    return photos;
}
