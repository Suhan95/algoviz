import type { AlgorithmInfo } from '../types'
import { bubbleSort } from './sorting/bubbleSort'
import { selectionSort } from './sorting/selectionSort'
import { insertionSort } from './sorting/insertionSort'
import { mergeSort } from './sorting/mergeSort'
import { quickSort } from './sorting/quickSort'
import { linearSearch } from './searching/linearSearch'
import { binarySearch } from './searching/binarySearch'
import { stack } from './dataStructures/stack'
import { queue } from './dataStructures/queue'
import { linkedList } from './dataStructures/linkedList'
import { binarySearchTree } from './dataStructures/binarySearchTree'
import { bfs } from './graphs/bfs'
import { dfs } from './graphs/dfs'
import { dijkstra } from './graphs/dijkstra'

export const algorithms: AlgorithmInfo[] = [
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  linearSearch,
  binarySearch,
  stack,
  queue,
  linkedList,
  binarySearchTree,
  bfs,
  dfs,
  dijkstra,
]

export const algorithmsById: Record<string, AlgorithmInfo> = Object.fromEntries(
  algorithms.map((a) => [a.id, a])
)

export interface SidebarGroup {
  label: string
  items: AlgorithmInfo[]
}

export const sidebarGroups: SidebarGroup[] = [
  { label: 'Sorting', items: algorithms.filter((a) => a.category === 'sorting') },
  { label: 'Searching', items: algorithms.filter((a) => a.category === 'searching') },
  {
    label: 'Data Structures',
    items: algorithms.filter((a) => ['stack', 'queue', 'linkedlist', 'tree'].includes(a.category)),
  },
  { label: 'Graphs', items: algorithms.filter((a) => a.category === 'graph') },
]

export {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  linearSearch,
  binarySearch,
  stack,
  queue,
  linkedList,
  binarySearchTree,
  bfs,
  dfs,
  dijkstra,
}
