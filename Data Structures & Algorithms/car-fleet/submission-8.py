class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        pos_time: list[list[int]] = [] # pos, time
        for i in range(len(position)):
            time = (target - position[i]) / speed[i]
            pos_time.append([position[i], time])
        pos_time.sort(key = lambda x: x[0], reverse = True)

        stack: list[list[int]] = []

        for pos, time in pos_time:
            if stack:
                top = stack[-1]
                _, time_top = top
                if time > time_top:
                    stack.append([pos, time])
            else:
                stack.append([pos, time])

        return len(stack)