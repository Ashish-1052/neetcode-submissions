class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        if (hand.length % groupSize !== 0) return false;

        const count = new Map();
        for (let num of hand) {
            count.set(num, (count.get(num) || 0) + 1);
        }
        hand.sort((a, b) => a - b);
        for (let num of hand) {
            if (count.get(num) > 0) {
                for (let i = num; i < num + groupSize; i++) {
                    if (!count.get(i)) return false;
                    count.set(i, count.get(i) - 1);
                }
            }
        }
        return true;
    }
}
