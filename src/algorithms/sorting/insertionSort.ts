import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: VisualizationStep[] = []

  steps.push({
    currentLine: 1,
    explanation: `We start with [${arr.join(', ')}]. Insertion sort builds the sorted array one element at a time, inserting each new element into its correct position.`,
    action: 'Start',
    variables: { n },
    array: [...arr],
    sorted: [0],
  })

  for (let i = 1; i < n; i++) {
    const key = arr[i]
    let j = i - 1
    steps.push({
      currentLine: 3,
      explanation: `Take arr[${i}] = ${key} as the key to insert into the sorted portion [${arr.slice(0, i).join(', ')}].`,
      action: 'Pick key',
      variables: { i, key },
      array: [...arr],
      pivot: i,
      sorted: Array.from({ length: i }, (_, k) => k),
    })

    while (j >= 0 && arr[j] > key) {
      steps.push({
        currentLine: 5,
        explanation: `arr[${j}] = ${arr[j]} is greater than key (${key}), so shift it one position right.`,
        action: 'Shift',
        variables: { i, j, key },
        array: [...arr],
        comparing: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => k),
      })
      arr[j + 1] = arr[j]
      j--
      steps.push({
        currentLine: 6,
        explanation: `Array after shift: [${arr.join(', ')}]`,
        action: 'Shifted',
        variables: { i, j, key },
        array: [...arr],
        swapping: [j + 1, j + 2],
        sorted: Array.from({ length: i }, (_, k) => k),
      })
    }

    arr[j + 1] = key
    steps.push({
      currentLine: 8,
      explanation: `Insert key ${key} at index ${j + 1}. Array is now [${arr.join(', ')}].`,
      action: 'Insert',
      variables: { i, j: j + 1, key },
      array: [...arr],
      pivot: j + 1,
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
    })
  }

  steps.push({
    currentLine: 9,
    explanation: `The array is fully sorted: [${arr.join(', ')}].`,
    action: 'Done',
    variables: { n },
    array: [...arr],
    sorted: Array.from({ length: n }, (_, k) => k),
  })

  return steps
}

export const insertionSort: AlgorithmInfo = {
  id: 'insertion-sort',
  name: 'Insertion Sort',
  category: 'sorting',
  groupLabel: 'Sorting',
  code,
  description:
    'Insertion sort grows a sorted region at the front of the array. Each new element is compared backward through the sorted region and inserted where it belongs.',
  whenToUse: 'Great for small or nearly-sorted datasets, and for online sorting where data arrives one item at a time.',
  advantages: ['Efficient on small or nearly sorted data (close to O(n))', 'Stable and in-place', 'Simple, adaptive algorithm'],
  disadvantages: ['O(n²) worst case on large, reverse-sorted input', 'Shifting elements can be costly for large arrays'],
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  defaultInput: [9, 4, 6, 2, 8, 3],
  generateSteps,
}
