import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `class Stack {
    int arr[MAX], top = -1;

    void push(int x) {
        arr[++top] = x;
    }

    int pop() {
        return arr[top--];
    }

    int peek() {
        return arr[top];
    }
};`

function generateSteps(input: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const stack: number[] = []

  steps.push({
    currentLine: 1,
    explanation: 'A stack follows Last-In-First-Out (LIFO) order: the last element pushed is the first one popped.',
    action: 'Start',
    variables: { size: 0 },
    stackItems: [],
  })

  for (const value of input) {
    steps.push({
      currentLine: 5,
      explanation: `push(${value}): place ${value} on top of the stack.`,
      action: 'Push',
      variables: { pushing: value, top: stack.length },
      stackItems: [...stack],
      swapping: [stack.length],
    })
    stack.push(value)
    steps.push({
      currentLine: 5,
      explanation: `Stack is now [${stack.join(', ')}] (top → ${stack[stack.length - 1]}).`,
      action: 'Pushed',
      variables: { top: stack.length - 1, size: stack.length },
      stackItems: [...stack],
    })
  }

  const popCount = Math.min(2, stack.length)
  for (let i = 0; i < popCount; i++) {
    const value = stack[stack.length - 1]
    steps.push({
      currentLine: 9,
      explanation: `pop(): remove and return the top element, ${value}.`,
      action: 'Pop',
      variables: { top: stack.length - 1 },
      stackItems: [...stack],
      comparing: [stack.length - 1],
    })
    stack.pop()
    steps.push({
      currentLine: 9,
      explanation: `Popped ${value}. Stack is now [${stack.join(', ')}].`,
      action: 'Popped',
      variables: { popped: value, size: stack.length },
      stackItems: [...stack],
      poppedValue: value,
    })
  }

  steps.push({
    currentLine: 13,
    explanation: stack.length > 0 ? `peek(): the top element is ${stack[stack.length - 1]}, without removing it.` : 'The stack is now empty.',
    action: 'Peek',
    variables: { size: stack.length },
    stackItems: [...stack],
  })

  return steps
}

export const stack: AlgorithmInfo = {
  id: 'stack',
  name: 'Stack',
  category: 'stack',
  groupLabel: 'Data Structures',
  code,
  description:
    'A stack is a linear data structure that follows Last-In-First-Out (LIFO) order. Elements are added and removed only from the top.',
  whenToUse: 'Function call management, undo history, expression evaluation, and depth-first traversal all rely on stacks.',
  advantages: ['O(1) push and pop', 'Simple to implement with an array or linked list', 'Natural fit for recursive / backtracking problems'],
  disadvantages: ['No random access to middle elements', 'Fixed-size array implementations can overflow'],
  complexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(n)' },
  defaultInput: [4, 8, 2, 9, 5],
  generateSteps,
}
