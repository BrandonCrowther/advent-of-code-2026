import { open } from "fs/promises";

class Node {
  character: string;
  next: Node | null;
  prev: Node | null;
  constructor(c: string) {
    this.character = c;
    this.next = null;
    this.prev = null;
  }
}

class CircularBuffer {
  currentNode: Node;
  originalNode: Node;

  constructor(chars: string[]) {
    this.currentNode = new Node(chars[0]!);
    this.originalNode = this.currentNode;
    chars.slice(1).forEach((c) => {
      const n = new Node(c);
      n.prev = this.currentNode;
      this.currentNode.next = n;
      this.currentNode = n;
    });
    this.originalNode.prev = this.currentNode;
    this.currentNode.next = this.originalNode;
    this.currentNode = this.originalNode;
  }

  cycleRight(): string {
    this.currentNode = this.currentNode.next!;
    return this.currentNode.character;
  }

  seekRight(c: string): number {
    let count = 0;
    do {
      count++;
    } while (this.cycleRight() != c);
    return count;
  }
}

// Sort according to value. Robot always starts at R
const sortP2 = (string: string) => {
  const convert: Record<string, number> = {
    r: 6,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  const split = string.split("").sort((a, b) => {
    if (convert[a] && convert[b]) return convert[a] > convert[b] ? -1 : 1;
    return 0;
  });
  return split;
};

const main = async (filename: string) => {
  const file = await open(filename);
  for await (const line of file.readLines()) {
    const buffer = new CircularBuffer("roygbv".split(""));

    const result = line.split("").reduce((prev, cur) => {
      return buffer.seekRight(cur) + prev;
    }, 0);
    console.log("Problem 1 Solution: ", result);

    const sorted = sortP2(line);
    const resultP2 = sorted.reduce((prev, cur) => {
      return buffer.seekRight(cur) + prev;
    }, 0);

    console.log("Problem 2 Solution: ", resultP2);
  }
};

main(process.argv[2]!);
