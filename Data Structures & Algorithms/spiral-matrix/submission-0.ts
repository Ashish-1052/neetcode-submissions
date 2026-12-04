class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
        const res: number[] = []

        while (top <= bottom && left <= right) {
            for (let c = left; c <= right; c++) {
                res.push(matrix[top][c]);
            }
            top++;
            for (let r = top; r <= bottom; r++) {
                res.push(matrix[r][right]);
            }
            right--;
            if (top <= bottom) {                     
                for (let c = right; c >= left; c--) res.push(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right) {
                for (let r = bottom; r >= top; r--) res.push(matrix[r][left]);
                left++;
            }
        }

        return res;
    }
}
