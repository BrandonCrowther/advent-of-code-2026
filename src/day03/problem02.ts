import { open } from "fs/promises";

type CoordinateChar = "#" | ".";
type Coordinate = readonly [x: number, y: number];

const computeDist = (n1: Coordinate, n2: Coordinate) => {
  // Vectorized
  const dx = n1[0] - n2[0];
  const dy = n1[1] - n2[1];
  return { dx, dy, total: Math.abs(dx) + Math.abs(dy) };
};

const main = async (filename: string) => {
  const file = await open(filename);
  let coordinateList: Coordinate[] = [];
  let yIndex = 0;
  for await (const line of file.readLines()) {
    if (line.length != 0) {
      // Intake phase
      const chars = line.split("") as CoordinateChar[];
      chars.forEach((v, i) => {
        if (v == "#") coordinateList.push([i, yIndex]);
      });
      yIndex++;
    } else {
      // Compute result
      const finalResult = coordinateList.reduce(
        (total, initialPoint, index) => {
          let pointResult = 0;
          const remaining = coordinateList.slice(index + 1);
          remaining.forEach((secondPoint) => {
            const { dx, dy } = computeDist(initialPoint, secondPoint);
            const p3 = remaining.find(
              ([x, y]) =>
                x === secondPoint[0] + dy && y === secondPoint[1] - dx,
            );
            const p4 = remaining.find(
              ([x, y]) =>
                x === initialPoint[0] + dy && y === initialPoint[1] - dx,
            );

            if (p3 && p4) pointResult++;
          });
          return pointResult + total;
        },
        0,
      );

      console.log(finalResult);
      coordinateList = [];
      yIndex = 0;
    }
  }
};

main(process.argv[2]!);
