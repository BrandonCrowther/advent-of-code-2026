import { open } from "fs/promises";

const main = async (filename: string) => {
  const scores: Map<number, number> = new Map();

  const file = await open(filename);
  for await (const line of file.readLines()) {
    const num = parseInt(line);
    scores.set(num, (scores.get(num) || 0) + 1);
  }

  const sorted = scores
    .keys()
    .map((i) => {
      return {
        num: i,
        freq: scores.get(i)!,
      };
    })
    .toArray()
    .sort((a, b) => (a.freq > b.freq ? 1 : -1))
    .map((i) => i.num);

  const answerA = sorted.slice(-3).reduce((p, c) => p * c);
  console.log("Problem 1: ", answerA);

  const [a, b, c] = sorted;
  if (a && b && c) {
    const answerB = [a, b, c].reduce((p, c) => p * c);
    console.log("Problem 2: ", answerB);
  }
};

main(process.argv[2]!);
