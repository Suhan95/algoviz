import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: VisualizationStep[] = []
  const sorted: Set<number> = new Set()

  steps.push({
    currentLine: 15,
    explanation: `We start with [${arr.join(', ')}]. Quick sort picks a pivot, partitions the array around it, then recursively sorts each side.`,
    action: 'Start',
    variables: { n },
    array: [...arr],
    sorted: [],
  })

  function partition(low: number, high: number): number {
    const pivot = arr[high]
    let i = low - 1
    steps.push({
      currentLine: 2,
      explanation: `Choosing arr[${high}] = ${pivot} as the pivot for range [${low}, ${high}].`,
      action: 'Choose pivot',
      variables: { low, high, pivot },
      array: [...arr],
      pivot: high,
      range: [low, high],
      sorted: Array.from(sorted),
    })

    for (let j = low; j < high; j++) {
      steps.push({
        currentLine: 5,
        explanation: `Comparing arr[${j}] = ${arr[j]} with pivot ${pivot}.`,
        action: 'Compare',
        variables: { i, j, pivot },
        array: [...arr],
        comparing: [j, high],
        pivot: high,
        range: [low, high],
        sorted: Array.from(sorted),
      })
      if (arr[j] < pivot) {
        i++
        steps.push({
          currentLine: 7,
          explanation: `${arr[j]} < pivot, so swap arr[${i}] and arr[${j}].`,
          action: 'Swap',
          variables: { i, j, pivot },
          array: [...arr],
          swapping: [i, j],
          pivot: high,
          range: [low, high],
          sorted: Array.from(sorted),
        })
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
      }
    }
    steps.push({
      currentLine: 10,
      explanation: `Placing pivot in its correct position by swapping arr[${i + 1}] and arr[${high}].`,
      action: 'Place pivot',
      variables: { i: i + 1, high },
      array: [...arr],
      swapping: [i + 1, high],
      range: [low, high],
      sorted: Array.from(sorted),
    })
    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    sorted.add(i + 1)
    steps.push({
      currentLine: 11,
      explanation: `Pivot ${arr[i + 1]} is now at its final sorted position, index ${i + 1}.`,
      action: 'Pivot placed',
      variables: { pivotIndex: i + 1 },
      array: [...arr],
      pivot: i + 1,
      sorted: Array.from(sorted),
    })
    return i + 1
  }

  function quickSortRec(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high)
      quickSortRec(low, pi - 1)
      quickSortRec(pi + 1, high)
    } else if (low === high) {
      sorted.add(low)
    }
  }

  quickSortRec(0, n - 1)

  steps.push({
    currentLine: 17,
    explanation: `The array is fully sorted: [${arr.join(', ')}].`,
    action: 'Done',
    variables: { n },
    array: [...arr],
    sorted: Array.from({ length: n }, (_, k) => k),
  })

  return steps
}

export const quickSort: AlgorithmInfo = {
  id: 'quick-sort',
  name: 'Quick Sort',
  category: 'sorting',
  groupLabel: 'Sorting',
  code,
  description:
    'Quick sort selects a pivot element and partitions the array so smaller elements land to its left and larger ones to its right, then recursively sorts each partition.',
  whenToUse: 'A common default choice for general-purpose in-place sorting where average-case speed matters most.',
  advantages: ['Very fast in practice, O(n log n) average', 'In-place, low memory overhead', 'Cache-friendly compared to merge sort'],
  disadvantages: ['O(n²) worst case on already-sorted or adversarial input', 'Not stable', 'Recursive, so uses call-stack space'],
  complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
  defaultInput: [7, 2, 1, 6, 8, 5, 3],
  generateSteps,
}
