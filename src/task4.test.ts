import { toRoman, fromRoman } from './task4';

describe('Task 4: Roman Numerals', () => {
    describe('toRoman', () => {
        test('should convert 1989 to MCMLXXXIX', () => {
            expect(toRoman(1989)).toBe('MCMLXXXIX');
        });
        test('should convert 2000 to MM', () => {
            expect(toRoman(2000)).toBe('MM');
        });
        test('should convert 68 to LXVIII', () => {
            expect(toRoman(68)).toBe('LXVIII');
        });
        test('should convert 109 to CIX', () => {
            expect(toRoman(109)).toBe('CIX');
        });
    });

    describe('fromRoman', () => {
        test('should convert MCMLXXXIX to 1989', () => {
            expect(fromRoman('MCMLXXXIX')).toBe(1989);
        });
        test('should convert MM to 2000', () => {
            expect(fromRoman('MM')).toBe(2000);
        });
        test('should convert LXVIII to 68', () => {
            expect(fromRoman('LXVIII')).toBe(68);
        });
        test('should convert CIX to 109', () => {
            expect(fromRoman('CIX')).toBe(109);
        });
    });
});
