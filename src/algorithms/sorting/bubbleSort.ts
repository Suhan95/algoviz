import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: VisualizationStep[] = []
  const sorted: number[] = []

  steps.push({
    currentLine: 1,
    explanation: `We start with the array [${arr.join(', ')}]. Bubble sort repeatedly steps through the list, comparing adjacent elements and swapping them if they are in the wrong order.`,
    action: 'Start',
    variables: { n },
    array: [...arr],
    sorted: [],
  })

  for (let i = 0; i < n - 1; i++) {
    steps.push({
      currentLine: 2,
      explanation: `Pass ${i + 1}: after this pass, the ${i + 1 === 1 ? 'largest' : `${i + 1}th largest`} element will be in its final position.`,
      action: 'Outer loop',
      variables: { i, n },
      array: [...arr],
      sorted: [...sorted],
    })

    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        currentLine: 3,
        explanation: `Comparing arr[${j}] = ${arr[j]} and arr[${j + 1}] = ${arr[j + 1]}.`,
        action: 'Compare',
        variables: { i, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1] },
        array: [...arr],
        comparing: [j, j + 1],
        sorted: [...sorted],
      })

      if (arr[j] > arr[j + 1]) {
        steps.push({
          currentLine: 4,
          explanation: `Since ${arr[j]} > ${arr[j + 1]}, we swap them.`,
          action: 'Swap',
          variables: { i, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1] },
          array: [...arr],
          swapping: [j, j + 1],
          sorted: [...sorted],
        })
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        steps.push({
          currentLine: 4,
          explanation: `Array after swap: [${arr.join(', ')}]`,
          action: 'Swapped',
          variables: { i, j },
          array: [...arr],
          swapping: [j, j + 1],
          sorted: [...sorted],
        })
      } else {
        steps.push({
          currentLine: 3,
          explanation: `${arr[j]} is not greater than ${arr[j + 1]}, so no swap is needed.`,
          action: 'No swap',
          variables: { i, j },
          array: [...arr],
          sorted: [...sorted],
        })
      }
    }
    sorted.unshift(n - i - 1)
    steps.push({
      currentLine: 7,
      explanation: `Element ${arr[n - i - 1]} is now in its correct sorted position (index ${n - i - 1}).`,
      action: 'Pass complete',
      variables: { i },
      array: [...arr],
      sorted: [...sorted],
    })
  }

  sorted.unshift(0)
  steps.push({
    currentLine: 8,
    explanation: `The array is fully sorted: [${arr.join(', ')}].`,
    action: 'Done',
    variables: { n },
    array: [...arr],
    sorted: Array.from({ length: n }, (_, k) => k),
  })

  return steps
}

export const bubbleSort: AlgorithmInfo = {
  id: 'bubble-sort',
  name: 'Bubble Sort',
  category: 'sorting',
  groupLabel: 'Sorting',
  code,
  description:
    'Bubble sort repeatedly walks through the array, comparing neighboring elements and swapping them when they are out of order. Larger values "bubble" to the end of the array with each pass.',
  whenToUse: 'Best for small datasets or teaching the concept of comparison-based sorting. Rarely used in production code.',
  advantages: ['Simple to understand and implement', 'Stable sort (equal elements keep their order)', 'Sorts in place, needs no extra memory'],
  disadvantages: ['O(n²) time makes it slow on large inputs', 'Many more swaps than other simple sorts on random data'],
  complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  defaultInput: [5, 2, 8, 1, 9, 4],
  generateSteps,
}
