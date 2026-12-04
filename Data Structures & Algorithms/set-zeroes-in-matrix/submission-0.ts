class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const pos = [];
        for (let r = 0; r < matrix.length; r++) {
            for (let c = 0; c < matrix[0].length; c++) {
                if (matrix[r][c] === 0) pos.push([r, c]);
            }
        }

        for (let p of pos) {
            const [R, C] = p;
            for (let c = 0; c < matrix[0].length; c++) {
                matrix[R][c] = 0;
            }
            for (let r = 0; r < matrix.length; r++) {
                matrix[r][C] = 0;
            }
        }
    }
}
