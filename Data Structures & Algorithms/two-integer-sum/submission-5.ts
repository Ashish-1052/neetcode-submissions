class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();
        let index = 0;
        for (let i = 0; i < nums.length; i++)  {
            if (map.get(nums[i])) {
                continue;
            };
            map.set(nums[i],index++);
        }
        for (let i = 0; i < nums.length; i++) {
            const toFind = target - nums[i];
            if (map.get(toFind) && i !== map.get(toFind)) {
                return [i, map.get(toFind)];
            }
        }
    }
}
