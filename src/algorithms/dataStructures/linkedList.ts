import type { AlgorithmInfo, VisualizationStep, ListNodeState } from '../../types'

const code = `struct Node {
    int data;
    Node* next;
};

void insertAtEnd(Node*& head, int value) {
    Node* newNode = new Node{value, nullptr};
    if (!head) { head = newNode; return; }
    Node* temp = head;
    while (temp->next) temp = temp->next;
    temp->next = newNode;
}

void traverse(Node* head) {
    while (head) {
        print(head->data);
        head = head->next;
    }
}`

function generateSteps(input: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = []
  const nodes: ListNodeState[] = []
  let headId: string | null = null

  steps.push({
    currentLine: 1,
    explanation: 'A singly linked list is a chain of nodes, where each node stores a value and a pointer to the next node.',
    action: 'Start',
    variables: { size: 0 },
    listNodes: [],
    headId: null,
  })

  input.forEach((value, idx) => {
    const id = `n${idx}`
    steps.push({
      currentLine: 7,
      explanation: `Create a new node holding ${value}.`,
      action: 'Create node',
      variables: { value },
      listNodes: nodes.map((n) => ({ ...n })),
      headId,
      activeNodeId: id,
    })

    if (!headId) {
      headId = id
      nodes.push({ id, value, next: null })
      steps.push({
        currentLine: 8,
        explanation: `List was empty, so the new node becomes the head.`,
        action: 'Set head',
        variables: { head: value },
        listNodes: nodes.map((n) => ({ ...n })),
        headId,
        activeNodeId: id,
      })
    } else {
      steps.push({
        currentLine: 9,
        explanation: `Traverse from head to the last node to find where to attach ${value}.`,
        action: 'Traverse',
        variables: { value },
        listNodes: nodes.map((n) => ({ ...n })),
        headId,
        activeNodeId: nodes[nodes.length - 1].id,
      })
      nodes[nodes.length - 1] = { ...nodes[nodes.length - 1], next: id }
      nodes.push({ id, value, next: null })
      steps.push({
        currentLine: 10,
        explanation: `Link the last node's next pointer to the new node (${value}).`,
        action: 'Link',
        variables: { value },
        listNodes: nodes.map((n) => ({ ...n })),
        headId,
        activeNodeId: id,
      })
    }
  })

  steps.push({
    currentLine: 14,
    explanation: 'Traverse the completed list from head to tail, printing each value.',
    action: 'Traverse all',
    variables: { size: nodes.length },
    listNodes: nodes.map((n) => ({ ...n })),
    headId,
    activeNodeId: headId,
  })

  nodes.forEach((n) => {
    steps.push({
      currentLine: 16,
      explanation: `Visiting node with value ${n.value}.`,
      action: 'Visit',
      variables: { value: n.value },
      listNodes: nodes.map((x) => ({ ...x })),
      headId,
      activeNodeId: n.id,
    })
  })

  return steps
}

export const linkedList: AlgorithmInfo = {
  id: 'linked-list',
  name: 'Singly Linked List',
  category: 'linkedlist',
  groupLabel: 'Data Structures',
  code,
  description:
    'A singly linked list stores elements as nodes, each pointing to the next. Unlike arrays, nodes are not stored contiguously in memory.',
  whenToUse: 'Useful when frequent insertions/removals are needed and you don\'t need fast random access by index.',
  advantages: ['O(1) insertion/removal at the head', 'Dynamic size, no need to pre-allocate', 'No shifting required on insert/delete'],
  disadvantages: ['O(n) access time to a specific index', 'Extra memory for storing pointers', 'No backward traversal (singly linked)'],
  complexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)', space: 'O(n)' },
  defaultInput: [5, 3, 8, 1],
  generateSteps,
}
