/**
 * Generates a Tribonacci sequence.
 * 
 * @param signature Array of 0-3 starting integers.
 * @param n Total number of elements to return (including signature).
 * @returns Tribonacci sequence of length n.
 */
export function tribonacci(signature: number[], n: number): number[] {
    if (n === 0) return [];
    if (n <= signature.length) return signature.slice(0, n);

    const result = [...signature];
    while (result.length < n) {
        // If signature has fewer than 3 elements, we pad with 0 internally for the sum
        // but the prompt examples show signatures of length 3.
        // However, the rule is "sum of last 3".
        const last3 = result.slice(-3);
        const sum = last3.reduce((a, b) => a + b, 0);
        result.push(sum);
    }

    return result;
}
