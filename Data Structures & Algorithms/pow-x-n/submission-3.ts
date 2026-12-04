class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow2(x: number, n: number): number {
        if (n === 0) return 1;
        return n < 0 ? 1 / (x * this.myPow2(x, Math.abs(n) - 1)) : x * this.myPow2(x, n - 1);
    }

    myPow(x: number, n: number): number {
        function helper(x, n) {
            if (x === 0) {
                return 0;
            }
            if (n === 0) {
                return 1;
            }

            const res = helper(x * x, Math.floor(n / 2));
            return n % 2 === 0 ? res : x * res;
        }

        const res = helper(x, Math.abs(n));
        return n >= 0 ? res : 1 / res;
    }
}
