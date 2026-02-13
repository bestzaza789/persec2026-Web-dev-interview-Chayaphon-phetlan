import { tribonacci } from './task6';

describe('Task 6: Tribonacci', () => {
    test('f([1, 3, 5], 5) => [1, 3, 5, 9, 17]', () => {
        expect(tribonacci([1, 3, 5], 5)).toEqual([1, 3, 5, 9, 17]);
    });
    test('f([2, 2, 2], 3) => [2, 2, 2]', () => {
        expect(tribonacci([2, 2, 2], 3)).toEqual([2, 2, 2]);
    });
    test('f([10, 10, 10], 4) => [10, 10, 10, 30]', () => {
        expect(tribonacci([10, 10, 10], 4)).toEqual([10, 10, 10, 30]);
    });
    test('should handle empty signarute f([], 3)', () => {
        // If the signature is empty, it remains empty or produces zeros?
        // Usually Tribonacci implies at least a signature, but let's see.
        // If signature is empty, sum of last 3 is always 0.
        expect(tribonacci([], 3)).toEqual([0, 0, 0]);
    });
});
