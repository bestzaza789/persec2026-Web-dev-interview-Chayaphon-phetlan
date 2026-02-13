/**
 * Prioritized autocomplete function.
 * 
 * @param search Search term (case-insensitive).
 * @param items List of items to search from.
 * @param maxResult Maximum number of results to return.
 * @returns Sorted and filtered list of items.
 */
export function autocomplete(search: string, items: string[], maxResult: number): string[] {
    const query = search.toLowerCase();

    // 1. Filter items that contain the search term
    const filtered = items.filter(item => item.toLowerCase().includes(query));

    // 2. Sort based on priority rules
    const sorted = filtered.sort((a, b) => {
        const aLower = a.toLowerCase();
        const bLower = b.toLowerCase();

        const aStarts = aLower.startsWith(query);
        const bStarts = bLower.startsWith(query);

        // Priority 1: Starts with search
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;

        // Both start with search, or both don't.
        const aEnds = aLower.endsWith(query);
        const bEnds = bLower.endsWith(query);

        if (aEnds && !bEnds) return 1; // Ends with is lower priority than middle
        if (!aEnds && bEnds) return -1;

        // If both are in the same category, use alphabetical sort
        return a.localeCompare(b);
    });

    return sorted.slice(0, maxResult);
}
