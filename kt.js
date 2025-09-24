#!/usr/bin/env node

class Node {
  constructor(squareValue) {
    this.value = squareValue;
    this.distance = null;
    this.predecessor = null;
  }
}

/* 
  Guidelines for conditionals when searching for 'nextMove':
  - Can't produce negative 'x' or a negative 'y'
  - Can't produce 'x' or 'y' over number 7
  - Can't produce 'x' or 'y' that matches currentNodeObj values
  - New node needs to increase distance by '1'
  - New node needs to set predecessor to value of previous node
  */

const determineNextMove = (currentNode, endValue) => {
  const currentX = currentNode.value[0];
  const currentY = currentNode.value[1];

  const endX = endValue[0];
  const endY = endValue[1];

  const queue = [];

  const possibleMoves = [
    { x: 1, y: 2 },
    { x: 2, y: 1 },
    { x: 1, y: -2 },
    { x: 2, y: -1 },
    { x: -1, y: -2 },
    { x: -2, y: -1 },
    { x: -1, y: 2 },
    { x: -2, y: 1 },
  ];

  while (queue.length !== 0) {
    const move = possibleMoves.shift();
  }
};

export const knightMoves = (startSquare, endSquare) => {
  const queue = [];

  let startNode = new Node(startSquare);
  startNode.distance = 0;

  queue.push(startNode);

  // while (queue.length !== 0){
  const current = queue.shift();
  const nextMove = determineNextMove(current, endSquare);
  /* 
  const newNode = newNode(nextMove);
  newNode.distance = current.distance + 1
  newNode.predecessor = current
  queue.push(newNode)
  */

  // }
};
