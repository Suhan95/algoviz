import type { AlgorithmInfo, VisualizationStep } from '../../types'

const code = `class Queue {
    int arr[MAX], front = 0, rear = -1, count = 0;

    void enqueue(int x) {
        arr[++rear] = x;
        count++;
    }

    int dequeue() {
        int val = arr[front++];
        count--;
        return val;
    }
};`

function generateSteps(input: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const queue: number[] = []

  steps.push({
    currentLine: 1,
    explanation: 'A queue follows First-In-First-Out (FIFO) order: the first element enqueued is the first one dequeued.',
    action: 'Start',
    variables: { size: 0 },
    queueItems: [],
  })

  for (const value of input) {
    steps.push({
      currentLine: 5,
      explanation: `enqueue(${value}): add ${value} to the rear of the queue.`,
      action: 'Enqueue',
      variables: { enqueuing: value, rear: queue.length },
      queueItems: [...queue],
      swapping: [queue.length],
    })
    queue.push(value)
    steps.push({
      currentLine: 6,
      explanation: `Queue is now [${queue.join(', ')}] (front → ${queue[0]}).`,
      action: 'Enqueued',
      variables: { size: queue.length },
      queueItems: [...queue],
    })
  }

  const dequeueCount = Math.min(2, queue.length)
  for (let i = 0; i < dequeueCount; i++) {
    const value = queue[0]
    steps.push({
      currentLine: 10,
      explanation: `dequeue(): remove and return the front element, ${value}.`,
      action: 'Dequeue',
      variables: { front: value },
      queueItems: [...queue],
      comparing: [0],
    })
    queue.shift()
    steps.push({
      currentLine: 12,
      explanation: `Dequeued ${value}. Queue is now [${queue.join(', ')}].`,
      action: 'Dequeued',
      variables: { dequeued: value, size: queue.length },
      queueItems: [...queue],
      poppedValue: value,
    })
  }

  return steps
}

export const queue: AlgorithmInfo = {
  id: 'queue',
  name: 'Queue',
  category: 'queue',
  groupLabel: 'Data Structures',
  code,
  description:
    'A queue is a linear data structure that follows First-In-First-Out (FIFO) order. Elements are added at the rear and removed from the front.',
  whenToUse: 'Task scheduling, breadth-first traversal, print queues, and buffering data between producers and consumers.',
  advantages: ['O(1) enqueue and dequeue with a proper implementation', 'Preserves arrival order', 'Natural fit for BFS and scheduling'],
  disadvantages: ['No random access to middle elements', 'Naive array shifting is O(n) unless a circular buffer is used'],
  complexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)', space: 'O(n)' },
  defaultInput: [3, 7, 1, 9, 4],
  generateSteps,
}
