import { reorderDigits } from './task5';

describe('Task 5: Digit Reordering', () => {
    test('should convert 3008 to 8300', () => {
        expect(reorderDigits(3008)).toBe(8300);
    });
    test('should convert 1989 to 9981', () => {
        expect(reorderDigits(1989)).toBe(9981);
    });
    test('should convert 2679 to 9762', () => {
        expect(reorderDigits(2679)).toBe(9762);
    });
    test('should convert 9163 to 9631', () => {
        expect(reorderDigits(9163)).toBe(9631);
    });
});
