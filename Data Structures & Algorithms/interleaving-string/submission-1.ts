class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        const m = s1.length;
        const n = s2.length;

        if (m + n !== s3.length) return false;

        const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(-1));

        function dfs(i: number, j: number, k: number) {
            if (k === s3.length) {
                return i === m && j === n;
            }
            if (dp[i][j] !== -1) {
                return dp[i][j];
            }
            if (i < m && s3[k] === s1[i]) {
                if (dfs(i + 1, j, k + 1)) {
                    dp[i][j] = true;
                    return true;
                }
            }
            if (j < n && s3[k] === s2[j]) {
                 if (dfs(i, j + 1, k + 1)) {
                    dp[i][j] = true;
                    return true;
                }
            }
            dp[i][j] = false;
            return false;
        }
        return dfs(0, 0, 0);
    }
}
