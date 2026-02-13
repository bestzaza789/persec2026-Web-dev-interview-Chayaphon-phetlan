/**
 * Reorders the digits of a positive integer in descending order.
 * 
 * @param n Positive integer.
 * @returns Integer with digits in descending order.
 */
export function reorderDigits(n: number): number {
    return parseInt(n.toString().split('').sort((a, b) => b.localeCompare(a)).join(''), 10);
}
