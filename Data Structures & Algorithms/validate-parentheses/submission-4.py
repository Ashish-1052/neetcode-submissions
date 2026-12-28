class Solution:
    def isValid(self, s: str) -> bool:
        stack: list[str] = []
        brack_dict: dict[str, str] = { 
            ')': '(',
            '}': '{',
            ']': '['
         }
        for x in s:
            if x == ')' or x == '}' or x == ']':
                if not bool(stack):
                    return False
                element_to_match = brack_dict[x]
                top = stack[-1]
                if element_to_match == top:
                    stack.pop()
                else:
                    stack.append(x)
            else:
                stack.append(x)
        print(stack)

        return len(stack) == 0