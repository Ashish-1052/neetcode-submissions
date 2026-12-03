class Solution {
    /**
     * @param {number[][]} triplets
     * @param {number[]} target
     * @return {boolean}
     */
    mergeTriplets(triplets: number[][], target: number[]): boolean {
        let found = new Set;
        for (let t of triplets) {
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {
                for (let i = 0; i < 3; i++) {
                    if (t[i] === target[i]) found.add(i);
                }
            }
        }
        return found.size === 3;
    }
}
