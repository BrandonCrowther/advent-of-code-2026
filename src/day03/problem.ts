import { open } from "fs/promises";

type CoordinateChar = "#" | ".";
type Coordinate = readonly [x: number, y: number];

const computeDist = (n1: Coordinate, n2: Coordinate) =>
  Math.abs(n1[0] - n2[0]) + Math.abs(n1[1] - n2[1]);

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
      const result = coordinateList.reduce((total, vX1, index) => {
        let matches = 0;
        const remaining = coordinateList.slice(index + 1);
        const alignedX = remaining.filter(([, y]) => y === vX1[1]);
        const alignedY = remaining.filter(([x]) => x === vX1[0]);

        alignedX.forEach((vX2) => {
          const candidateThirds = remaining.filter(([x]) => x === vX2[0]);
          candidateThirds.forEach((vY2) => {
            const candidateFourths = alignedY.filter(([, y]) => {
              return vY2[1] === y;
            });
            candidateFourths.forEach((vY1) => {
              const distances = [
                computeDist(vX1, vX2),
                computeDist(vX1, vY1),
                computeDist(vY2, vY1),
              ];
              console.log(distances);
              console.log(vX1, vX2, vY1, vY2);

              if (
                distances.every((val) => val === distances[0]) &&
                distances[0] !== 0
              ) {
                matches++;
              }
            });
          });
        });

        return matches + total;
      }, 0);
      console.log(result);
      coordinateList = [];
      yIndex = 0;
    }
  }
};

main(process.argv[2]!);
