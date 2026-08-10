import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`

function generateSteps(input: number[], extra?: Record<string, unknown>): VisualizationStep[] {
  const arr = [...input].sort((a, b) => a - b)
  const n = arr.length
  const target = typeof extra?.target === 'number' ? (extra!.target as number) : arr[Math.floor(n / 2)]
  const steps: VisualizationStep[] = []

  steps.push({
    currentLine: 2,
    explanation: `Binary search requires a sorted array. Sorted input: [${arr.join(', ')}]. Searching for target = ${target}.`,
    action: 'Start',
    variables: { n, target },
    array: [...arr],
    range: [0, n - 1],
  })

  let low = 0
  let high = n - 1

  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2)
    steps.push({
      currentLine: 4,
      explanation: `Middle of range [${low}, ${high}] is index ${mid}, value ${arr[mid]}.`,
      action: 'Compute mid',
      variables: { low, high, mid },
      array: [...arr],
      comparing: [mid],
      range: [low, high],
    })

    if (arr[mid] === target) {
      steps.push({
        currentLine: 5,
        explanation: `arr[${mid}] = ${arr[mid]} equals the target. Found at index ${mid}.`,
        action: 'Found',
        variables: { mid, target },
        array: [...arr],
        found: mid,
        range: [low, high],
      })
      return steps
    } else if (arr[mid] < target) {
      steps.push({
        currentLine: 7,
        explanation: `arr[${mid}] = ${arr[mid]} < target ${target}, so search the right half.`,
        action: 'Search right',
        variables: { mid, target },
        array: [...arr],
        comparing: [mid],
        range: [mid + 1, high],
      })
      low = mid + 1
    } else {
      steps.push({
        currentLine: 9,
        explanation: `arr[${mid}] = ${arr[mid]} > target ${target}, so search the left half.`,
        action: 'Search left',
        variables: { mid, target },
        array: [...arr],
        comparing: [mid],
        range: [low, mid - 1],
      })
      high = mid - 1
    }
  }

  steps.push({
    currentLine: 12,
    explanation: `Search range is empty (low > high). Target ${target} is not in the array.`,
    action: 'Not found',
    variables: { target },
    array: [...arr],
    found: null,
  })

  return steps
}

export const binarySearch: AlgorithmInfo = {
  id: 'binary-search',
  name: 'Binary Search',
  category: 'searching',
  groupLabel: 'Searching',
  code,
  description:
    'Binary search repeatedly halves a sorted array\'s search range, comparing the middle element to the target to decide which half to continue searching.',
  whenToUse: 'The go-to search for sorted, static or rarely-changing datasets where fast lookups matter.',
  advantages: ['O(log n) time, very fast even on large arrays', 'Predictable performance'],
  disadvantages: ['Requires the array to be sorted first', 'Less efficient than hashing for pure lookups'],
  complexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)' },
  defaultInput: [2, 4, 5, 7, 8, 9, 12, 15],
  generateSteps,
}
