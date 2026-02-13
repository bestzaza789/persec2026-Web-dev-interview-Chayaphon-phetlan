/**
 * Sorts an array of strings naturally (recognizing numbers within strings).
 * 
 * @param items Array of strings to sort.
 * @returns A new array sorted naturally.
 */
export function naturalSort(items: string[]): string[] {
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
    return [...items].sort(collator.compare);
}
