
const mergeTimeRanges = (ranges, threshold) => {
  // 1. Handle edge cases: If no ranges are provided, return an empty array.
  if (!ranges || ranges.length === 0) {
    return [];
  }

  // 2. Sort the ranges by their start time (index 0).
  // We use slice() to create a shallow copy, ensuring we don't
  // mutate the original input array (a good practice for modules).
  const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);

  // 3. Initialize the mergedRanges array with the very first range.
  // We make a copy of the range to avoid modifying the sortedRanges array directly.
  const mergedRanges = [[...sortedRanges[0]]];

  // 4. Iterate through the sorted ranges, starting from the second item (index 1).
  for (let i = 1; i < sortedRanges.length; i++) {
    const nextRange = sortedRanges[i];
    
    // Get the last range that was added to our merged list.
    const currentRange = mergedRanges[mergedRanges.length - 1];

    // 5. Check the merge condition.
    // This condition covers two cases:
    // a) Direct overlap: nextRange[0] <= currentRange[1]
    // b) Gap within threshold: nextRange[0] > currentRange[1] AND
    //                         nextRange[0] <= currentRange[1] + threshold
    if (nextRange[0] <= currentRange[1] + threshold) {
      // 6. Merge the ranges.
      // We update the end of the 'currentRange' to be the new, later end time.
      // This handles cases where the 'nextRange' is completely enveloped
      // by the 'currentRange' (e.g., current=[0, 20], next=[5, 10]).
      currentRange[1] = Math.max(currentRange[1], nextRange[1]);
    } else {
      // 7. Gap is too large. Start a new merged interval.
      // We push a copy of the 'nextRange' to start a new entry.
      mergedRanges.push([...nextRange]);
    }
  }

  // 8. Return the final merged and sorted ranges.
  return mergedRanges;
};

module.exports = {
  mergeTimeRanges,
};
