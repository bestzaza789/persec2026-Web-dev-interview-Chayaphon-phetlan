import { naturalSort } from './task2';

describe('Task 2: naturalSort', () => {
    test('should sort mixed alphanumeric strings correctly (Example 1)', () => {
        const input = ["TH19", "SG20", "TH2"];
        const expected = ["SG20", "TH2", "TH19"];
        expect(naturalSort(input)).toEqual(expected);
    });

    test('should sort mixed alphanumeric strings correctly (Example 2)', () => {
        const input = ["TH10", "TH3Netflix", "TH1", "TH7"];
        const expected = ["TH1", "TH3Netflix", "TH7", "TH10"];
        expect(naturalSort(input)).toEqual(expected);
    });
});
