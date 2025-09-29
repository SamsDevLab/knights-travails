#!/usr/bin/env node

class Node {
  constructor(squareValue) {
    this.value = squareValue;
    this.predecessor = null;
  }
}

export const knightMoves = (startSquare, endSquare) => {
  const possibleMoves = [
    { x: 2, y: 1 },
    { x: 1, y: 2 },
    { x: 2, y: -1 },
    { x: 1, y: -2 },
    { x: -2, y: -1 },
    { x: -1, y: -2 },
    { x: -2, y: 1 },
    { x: -1, y: 2 },
  ];

  const queue = [];

  let startNode = new Node(startSquare, 0);
  queue.push(startNode);

  const visitedNodes = [startNode];

  let finalNode = null;

  while (queue.length !== 0 && finalNode === null) {
    const currentNode = queue.shift();

    for (const move of possibleMoves) {
      const newX = currentNode.value[0] + move.x;
      const newY = currentNode.value[1] + move.y;
      const newSquareCandidate = [newX, newY];

      if (newX === endSquare[0] && newY === endSquare[1]) {
        const endNode = new Node(newSquareCandidate);
        endNode.predecessor = currentNode;
        finalNode = endNode;
        break;
      }

      let visited = null;

      for (let node of visitedNodes) {
        const nodeValue = node.value;

        if (nodeValue[0] === newX && nodeValue[1] === newY) {
          visited = true;
          break;
        }
      }

      if (visited === true) {
        continue;
      } else if (newX >= 0 && newX <= 7 && newY >= 0 && newY <= 7) {
        const newNode = new Node(newSquareCandidate);
        newNode.predecessor = currentNode;
        queue.push(newNode);
        visitedNodes.push(newNode);
      }
    }
  }

  const finalValues = [];
  let moveCount = -1;

  while (finalNode !== null) {
    finalValues.push(finalNode.value);
    moveCount += 1;
    finalNode = finalNode.predecessor;
  }

  const finalArr = finalValues.reverse();

  return `You made it in ${moveCount} moves! Here's your path:
  ${finalArr.map((element) => `\n[${element}]`).join("")}\n`;
};
