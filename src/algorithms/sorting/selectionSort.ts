import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: VisualizationStep[] = []
  const sorted: number[] = []

  steps.push({
    currentLine: 1,
    explanation: `We start with [${arr.join(', ')}]. Selection sort finds the smallest remaining element and moves it to the front on each pass.`,
    action: 'Start',
    variables: { n },
    array: [...arr],
    sorted: [],
  })

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    steps.push({
      currentLine: 3,
      explanation: `Pass ${i + 1}: assume arr[${i}] = ${arr[i]} is the smallest so far.`,
      action: 'Assume minimum',
      variables: { i, minIdx },
      array: [...arr],
      pivot: minIdx,
      sorted: [...sorted],
    })

    for (let j = i + 1; j < n; j++) {
      steps.push({
        currentLine: 5,
        explanation: `Comparing arr[${j}] = ${arr[j]} with current minimum arr[${minIdx}] = ${arr[minIdx]}.`,
        action: 'Compare',
        variables: { i, j, minIdx, 'arr[j]': arr[j] },
        array: [...arr],
        comparing: [j, minIdx],
        sorted: [...sorted],
      })
      if (arr[j] < arr[minIdx]) {
        minIdx = j
        steps.push({
          currentLine: 6,
          explanation: `New minimum found: arr[${j}] = ${arr[j]}.`,
          action: 'New minimum',
          variables: { i, j, minIdx },
          array: [...arr],
          pivot: minIdx,
          sorted: [...sorted],
        })
      }
    }

    if (minIdx !== i) {
      steps.push({
        currentLine: 9,
        explanation: `Swapping arr[${i}] = ${arr[i]} with the minimum found, arr[${minIdx}] = ${arr[minIdx]}.`,
        action: 'Swap',
        variables: { i, minIdx },
        array: [...arr],
        swapping: [i, minIdx],
        sorted: [...sorted],
      })
      ;[arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]
    }

    sorted.push(i)
    steps.push({
      currentLine: 9,
      explanation: `Index ${i} now holds its final sorted value, ${arr[i]}.`,
      action: 'Position fixed',
      variables: { i },
      array: [...arr],
      sorted: [...sorted],
    })
  }

  sorted.push(n - 1)
  steps.push({
    currentLine: 10,
    explanation: `The array is fully sorted: [${arr.join(', ')}].`,
    action: 'Done',
    variables: { n },
    array: [...arr],
    sorted: Array.from({ length: n }, (_, k) => k),
  })

  return steps
}

export const selectionSort: AlgorithmInfo = {
  id: 'selection-sort',
  name: 'Selection Sort',
  category: 'sorting',
  groupLabel: 'Sorting',
  code,
  description:
    'Selection sort divides the array into a sorted and unsorted region, then repeatedly selects the smallest element from the unsorted region and moves it to the end of the sorted region.',
  whenToUse: 'Useful when memory writes are costly, since it performs at most n swaps regardless of the input.',
  advantages: ['Simple implementation', 'Minimizes the number of swaps (at most n)', 'Sorts in place'],
  disadvantages: ['O(n²) comparisons even on a sorted array', 'Not stable in its typical implementation'],
  complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  defaultInput: [6, 3, 9, 2, 7, 1],
  generateSteps,
}
