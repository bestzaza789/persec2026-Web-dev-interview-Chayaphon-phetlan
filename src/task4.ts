/**
 * Converts an integer to a Roman numeral string.
 * Supports values from 1 to 3999.
 * 
 * @param n Integer to convert.
 * @returns Roman numeral string.
 */
export function toRoman(n: number): string {
    const lookup: [number, string][] = [
        [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
        [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
        [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];

    let result = '';
    let value = n;

    for (const [num, sym] of lookup) {
        while (value >= num) {
            result += sym;
            value -= num;
        }
    }

    return result;
}

/**
 * Converts a Roman numeral string to an integer.
 * 
 * @param s Roman numeral string.
 * @returns Integer value.
 */
export function fromRoman(s: string): number {
    const lookup: Record<string, number> = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000
    };

    let total = 0;
    for (let i = 0; i < s.length; i++) {
        const current = lookup[s[i]];
        const next = lookup[s[i + 1]];

        if (next && current < next) {
            total -= current;
        } else {
            total += current;
        }
    }

    return total;
}
