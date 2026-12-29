import math

class Solution:
    def evalRPN(self, tokens: List[str]) -> int:
        stack: list[str] = []

        for token in tokens:

            if token == '+' or token == '-' or token == '*' or token == '/':
                last = stack.pop()
                second_last = stack.pop()
                element_to_add = None
                if token == '+':
                    element_to_add = second_last + last
                elif token == '-':
                    element_to_add = second_last - last
                elif token == '*':
                    element_to_add = second_last * last
                else:
                    element_to_add = math.trunc(second_last / last)
                stack.append(element_to_add)
            else:
                stack.append(int(token))

        return stack[-1]
            
