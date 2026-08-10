import type { AlgorithmInfo, VisualizationStep, TreeNodeState } from '../../types'

const code = `struct Node {
    int data;
    Node *left, *right;
};

Node* insert(Node* root, int value) {
    if (!root) return new Node{value, nullptr, nullptr};
    if (value < root->data)
        root->left = insert(root->left, value);
    else
        root->right = insert(root->right, value);
    return root;
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const nodes: Record<string, TreeNodeState> = {}
  let rootId: string | null = null
  let counter = 0

  steps.push({
    currentLine: 1,
    explanation: 'A binary search tree keeps every left subtree smaller and every right subtree larger than its parent, enabling fast search.',
    action: 'Start',
    variables: { size: 0 },
    treeNodes: [],
    rootId: null,
  })

  function insert(value: number) {
    if (!rootId) {
      const id = `t${counter++}`
      nodes[id] = { id, value, left: null, right: null }
      rootId = id
      steps.push({
        currentLine: 7,
        explanation: `Tree is empty, so ${value} becomes the root.`,
        action: 'Insert root',
        variables: { value },
        treeNodes: Object.values(nodes).map((n) => ({ ...n })),
        rootId,
        activeTreeNodeId: id,
      })
      return
    }

    let currentId = rootId
    while (true) {
      const current = nodes[currentId]
      steps.push({
        currentLine: 8,
        explanation: `Comparing ${value} with node ${current.value}.`,
        action: 'Compare',
        variables: { value, current: current.value },
        treeNodes: Object.values(nodes).map((n) => ({ ...n })),
        rootId,
        activeTreeNodeId: currentId,
      })

      if (value < current.value) {
        if (!current.left) {
          const id = `t${counter++}`
          nodes[id] = { id, value, left: null, right: null }
          nodes[currentId] = { ...current, left: id }
          steps.push({
            currentLine: 9,
            explanation: `${value} < ${current.value}, and there is no left child — insert ${value} as the left child of ${current.value}.`,
            action: 'Insert left',
            variables: { value, parent: current.value },
            treeNodes: Object.values(nodes).map((n) => ({ ...n })),
            rootId,
            activeTreeNodeId: id,
          })
          return
        }
        steps.push({
          currentLine: 9,
          explanation: `${value} < ${current.value}, so move to the left child.`,
          action: 'Go left',
          variables: { value },
          treeNodes: Object.values(nodes).map((n) => ({ ...n })),
          rootId,
          activeTreeNodeId: current.left,
        })
        currentId = current.left
      } else {
        if (!current.right) {
          const id = `t${counter++}`
          nodes[id] = { id, value, left: null, right: null }
          nodes[currentId] = { ...current, right: id }
          steps.push({
            currentLine: 11,
            explanation: `${value} >= ${current.value}, and there is no right child — insert ${value} as the right child of ${current.value}.`,
            action: 'Insert right',
            variables: { value, parent: current.value },
            treeNodes: Object.values(nodes).map((n) => ({ ...n })),
            rootId,
            activeTreeNodeId: id,
          })
          return
        }
        steps.push({
          currentLine: 11,
          explanation: `${value} >= ${current.value}, so move to the right child.`,
          action: 'Go right',
          variables: { value },
          treeNodes: Object.values(nodes).map((n) => ({ ...n })),
          rootId,
          activeTreeNodeId: current.right,
        })
        currentId = current.right
      }
    }
  }

  input.forEach((v) => insert(v))

  steps.push({
    currentLine: 13,
    explanation: `Binary search tree built from [${input.join(', ')}].`,
    action: 'Done',
    variables: { size: Object.keys(nodes).length },
    treeNodes: Object.values(nodes).map((n) => ({ ...n })),
    rootId,
  })

  return steps
}

export const binarySearchTree: AlgorithmInfo = {
  id: 'binary-search-tree',
  name: 'Binary Search Tree',
  category: 'tree',
  groupLabel: 'Data Structures',
  code,
  description:
    'A binary search tree (BST) is a node-based tree where each node\'s left subtree contains only smaller values and its right subtree only larger values.',
  whenToUse: 'Maintaining a dynamic, sorted collection that needs fast insert, delete, and lookup operations.',
  advantages: ['O(log n) search/insert/delete when balanced', 'In-order traversal yields sorted values', 'Dynamic size'],
  disadvantages: ['Can degrade to O(n) if it becomes unbalanced (e.g. sorted input)', 'More complex than arrays or lists', 'Needs rebalancing (AVL/Red-Black) for guaranteed performance'],
  complexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)', space: 'O(n)' },
  defaultInput: [8, 3, 10, 1, 6, 14, 4],
  generateSteps,
}
