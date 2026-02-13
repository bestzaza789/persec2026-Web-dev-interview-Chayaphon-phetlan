import { isBalanced } from './task1';

describe('Task 1: isBalanced', () => {
    test('should return true for simple pair "()"', () => {
        expect(isBalanced("()")).toBe(true);
    });

    test('should return true for balanced nested "(([]))"', () => {
        expect(isBalanced("(([]))")).toBe(true);
    });

    test('should return true for complex balanced "({[]})"', () => {
        expect(isBalanced("({[]})")).toBe(true);
    });

    test('should return false for unbalanced "(([{}])))"', () => {
        expect(isBalanced("(([{}])))")).toBe(false);
    });

    test('should return false for single closing parent ")"', () => {
        expect(isBalanced(")")).toBe(false);
    });

    test('should return false for mismatched nesting "([)]"', () => {
        expect(isBalanced("([)]")).toBe(false);
    });

    test('should return false for incomplete pair "([)"', () => {
        expect(isBalanced("([)")).toBe(false);
    });

    test('should return false for single opening brace "{"', () => {
        expect(isBalanced("{")).toBe(false);
    });

    test('should return true for standard balanced "([])"', () => {
        expect(isBalanced("([])")).toBe(true);
    });
});
