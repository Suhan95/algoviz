import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `void merge(int arr[], int l, int m, int r) {
    // merge two sorted halves arr[l..m] and arr[m+1..r]
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const steps: VisualizationStep[] = []

  steps.push({
    currentLine: 6,
    explanation: `We start with [${arr.join(', ')}]. Merge sort splits the array in half recursively, sorts each half, then merges the sorted halves back together.`,
    action: 'Start',
    variables: { n },
    array: [...arr],
    sorted: [],
  })

  function mergeSortRec(l: number, r: number) {
    if (l >= r) return
    const m = Math.floor((l + r) / 2)
    steps.push({
      currentLine: 8,
      explanation: `Splitting range [${l}, ${r}] at midpoint ${m} into [${l}, ${m}] and [${m + 1}, ${r}].`,
      action: 'Divide',
      variables: { l, r, m },
      array: [...arr],
      range: [l, r],
      sorted: [],
    })
    mergeSortRec(l, m)
    mergeSortRec(m + 1, r)
    merge(l, m, r)
  }

  function merge(l: number, m: number, r: number) {
    const left = arr.slice(l, m + 1)
    const right = arr.slice(m + 1, r + 1)
    let i = 0
    let j = 0
    let k = l

    steps.push({
      currentLine: 2,
      explanation: `Merging [${left.join(', ')}] and [${right.join(', ')}].`,
      action: 'Merge',
      variables: { l, m, r },
      array: [...arr],
      range: [l, r],
      sorted: [],
    })

    while (i < left.length && j < right.length) {
      steps.push({
        currentLine: 2,
        explanation: `Comparing left[${i}] = ${left[i]} and right[${j}] = ${right[j]}.`,
        action: 'Compare',
        variables: { i, j, k },
        array: [...arr],
        comparing: [l + i, m + 1 + j],
        range: [l, r],
        sorted: [],
      })
      if (left[i] <= right[j]) {
        arr[k] = left[i]
        i++
      } else {
        arr[k] = right[j]
        j++
      }
      steps.push({
        currentLine: 2,
        explanation: `Placing ${arr[k]} at index ${k}. Array so far: [${arr.join(', ')}].`,
        action: 'Write',
        variables: { k },
        array: [...arr],
        swapping: [k],
        range: [l, r],
        sorted: [],
      })
      k++
    }
    while (i < left.length) {
      arr[k] = left[i]
      steps.push({
        currentLine: 2,
        explanation: `Copying remaining left element ${left[i]} to index ${k}.`,
        action: 'Copy remainder',
        variables: { k },
        array: [...arr],
        swapping: [k],
        range: [l, r],
        sorted: [],
      })
      i++
      k++
    }
    while (j < right.length) {
      arr[k] = right[j]
      steps.push({
        currentLine: 2,
        explanation: `Copying remaining right element ${right[j]} to index ${k}.`,
        action: 'Copy remainder',
        variables: { k },
        array: [...arr],
        swapping: [k],
        range: [l, r],
        sorted: [],
      })
      j++
      k++
    }
    steps.push({
      currentLine: 3,
      explanation: `Range [${l}, ${r}] is now sorted: [${arr.slice(l, r + 1).join(', ')}].`,
      action: 'Merged',
      variables: { l, r },
      array: [...arr],
      sorted: l === 0 && r === n - 1 ? Array.from({ length: n }, (_, k2) => k2) : [],
      range: [l, r],
    })
  }

  mergeSortRec(0, n - 1)

  steps.push({
    currentLine: 11,
    explanation: `The array is fully sorted: [${arr.join(', ')}].`,
    action: 'Done',
    variables: { n },
    array: [...arr],
    sorted: Array.from({ length: n }, (_, k) => k),
  })

  return steps
}

export const mergeSort: AlgorithmInfo = {
  id: 'merge-sort',
  name: 'Merge Sort',
  category: 'sorting',
  groupLabel: 'Sorting',
  code,
  description:
    'Merge sort is a divide-and-conquer algorithm: it splits the array into halves, recursively sorts each half, then merges the two sorted halves back into one sorted array.',
  whenToUse: 'Ideal for large datasets and linked lists, and whenever a stable, predictable O(n log n) sort is required.',
  advantages: ['Guaranteed O(n log n) time in every case', 'Stable sort', 'Works well on linked lists and external sorting'],
  disadvantages: ['Requires O(n) extra space for merging', 'Slower constant factors than in-place sorts on small arrays'],
  complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
  defaultInput: [8, 3, 7, 4, 2, 9, 1],
  generateSteps,
}
