/**
 * Checks if a string containing '(', '[', '{', '}', ']', ')' has balanced and correctly nested symbols.
 * 
 * @param input The string to validate.
 * @returns true if balanced and correctly nested, false otherwise.
 */
export function isBalanced(input: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (const char of input) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else if (char === ')' || char === ']' || char === '}') {
            const last = stack.pop();
            if (last !== pairs[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}
