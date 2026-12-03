import fs from "fs";

const main = (filename: string) => {
  const data = fs.readFileSync(filename, { encoding: "utf8" });
  console.log("hello");
  console.log(data);
};

main(process.argv[2]!);
