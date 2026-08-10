import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`

function generateSteps(input: number[], extra?: Record<string, unknown>): VisualizationStep[] {
  const arr = [...input]
  const n = arr.length
  const target = typeof extra?.target === 'number' ? (extra!.target as number) : arr[Math.floor(n / 2)]
  const steps: VisualizationStep[] = []

  steps.push({
    currentLine: 1,
    explanation: `Searching for target = ${target} in [${arr.join(', ')}] by checking every element from left to right.`,
    action: 'Start',
    variables: { n, target },
    array: [...arr],
  })

  for (let i = 0; i < n; i++) {
    steps.push({
      currentLine: 3,
      explanation: `Checking arr[${i}] = ${arr[i]} against target ${target}.`,
      action: 'Compare',
      variables: { i, 'arr[i]': arr[i], target },
      array: [...arr],
      comparing: [i],
    })
    if (arr[i] === target) {
      steps.push({
        currentLine: 4,
        explanation: `Match found! Target ${target} is at index ${i}.`,
        action: 'Found',
        variables: { i, target },
        array: [...arr],
        found: i,
      })
      return steps
    }
  }

  steps.push({
    currentLine: 7,
    explanation: `Reached the end of the array without finding ${target}. Target is not present.`,
    action: 'Not found',
    variables: { target },
    array: [...arr],
    found: null,
  })

  return steps
}

export const linearSearch: AlgorithmInfo = {
  id: 'linear-search',
  name: 'Linear Search',
  category: 'searching',
  groupLabel: 'Searching',
  code,
  description: 'Linear search scans each element in order until it finds the target value or reaches the end of the array.',
  whenToUse: 'Works on unsorted data, or small collections where the overhead of sorting first is not worth it.',
  advantages: ['Works on unsorted arrays', 'Simple to implement', 'No extra memory required'],
  disadvantages: ['O(n) time, slow for large datasets', 'Much slower than binary search on sorted data'],
  complexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(1)' },
  defaultInput: [4, 8, 2, 9, 5, 1, 7],
  generateSteps,
}
