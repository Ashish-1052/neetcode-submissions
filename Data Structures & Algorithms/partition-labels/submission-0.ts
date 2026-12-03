class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S: string): number[] {
        const res = [];
        let i = 0;
        let curr = 0;
        let maxToReach = 0;
        const map = new Map();
        for (let j = 0; j < S.length; j++) {
            map.set(S[j], Math.max((map.get(S[j]) ?? 0), j));
        }
        // console.log(map);
        while (i < S.length) {
            // console.log({ maxToReach, i, curr });
            curr++;
            maxToReach = Math.max(maxToReach, map.get(S[i]));
            if (maxToReach === i) {
                res.push(curr);
                curr = 0;
            }
            i++;
        }
        return res;
    }
}
