class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        n = len(heights)
        stack = []

        leftMost = [0] * n
        for i in range(n):
            while stack and heights[i] <= heights[stack[-1]]:
                stack.pop()
            if stack:
                leftMost[i] = stack[-1] + 1
            stack.append(i) 

        stack = []

        rightMost = [n - 1] * n
        for i in range(n - 1, -1, -1):
            while stack and heights[i] <= heights[stack[-1]]:
                stack.pop()
            if stack:
                rightMost[i] = stack[-1] - 1
            stack.append(i) 

        max_area = 0
        for i in range(n):
            max_area = max(max_area, heights[i] * (rightMost[i] - leftMost[i] + 1))

        return max_area
