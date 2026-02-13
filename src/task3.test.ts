import { autocomplete } from './task3';

describe('Task 3: autocomplete', () => {
    const items = ["Mother", "Think", "Worthy", "Apple", "Android"];

    test('should prioritize "starts with" and respect maxResult (Example 3)', () => {
        const search = "th";
        const maxResult = 2;
        const expected = ["Think", "Mother"];
        expect(autocomplete(search, items, maxResult)).toEqual(expected);
    });

    test('should handle case-insensitive search', () => {
        expect(autocomplete("TH", items, 1)).toEqual(["Think"]);
    });

    test('should prioritize middle matches over end matches', () => {
        const testItems = ["Bath", "Think", "Mother"];
        expect(autocomplete("th", testItems, 3)).toEqual(["Think", "Mother", "Bath"]);
    });
});
