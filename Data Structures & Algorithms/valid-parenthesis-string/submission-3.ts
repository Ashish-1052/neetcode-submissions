class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    checkValidString(s: string): boolean {
        const memo = Array.from({ length: s.length + 1 }, () => new Array(s.length + 1).fill(-1));
        function dfs(i: number, open: number) { // i onwards if its possible to have a valid parenthesis
            if (open < 0) return false;
            if (i === s.length) {
                return open === 0;
            }

            if (memo[i][open] !== -1) {
                return memo[i][open];
            }

            if (s[i] === '(') {
                const res = dfs(i + 1, open + 1);
                memo[i][open] = res;
                return res;
            }

            if (s[i] === ')') {
                const res = dfs(i + 1, open - 1);
                memo[i][open] = res;
                return res;
            }

            const res = dfs(i + 1, open) || dfs(i + 1, open - 1) || dfs(i + 1, open + 1);
            memo[i][open] = res;
            return res;
        }
        return dfs(0, 0);
    }
}
