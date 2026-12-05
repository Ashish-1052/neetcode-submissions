class CountSquares {
    private map: Map<string, number>;
    private points: number[][]
    constructor() {
        this.map = new Map();
        this.points = [];
    }

    getKey(point: number[]): string {
        const [x, y] = point;
        return `${x}-${y}`;
    }
    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point: number[]): void {
        const key = this.getKey(point);
        this.map.set(key, (this.map.get(key) ?? 0) + 1);
        this.points.push(point);
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point: number[]): number {
        let res = 0;
        const [px, py] = point;
        for (let [x, y] of this.points) {
            if (Math.abs(x - px) === Math.abs(y - py) && px !== x) {
                res += (this.map.get(this.getKey([x, py])) ?? 0) * (this.map.get(this.getKey([px, y])) ?? 0);
            }
        }
        return res;
    }
}
