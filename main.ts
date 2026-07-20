import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import Parser from "./parser";
import { evaluate } from "./runtime/interpreter";

const repl = async () => {
  const parser = new Parser();

  const terminal = createInterface({
    input: stdin,
    output: stdout,
  });

  console.log("\nREPL v1");

  while (true) {
    const input = await terminal.question("> ");

    if (input.trim() === "exit") {
      terminal.close();
      break;
    }

    if (!input.trim()) {
      continue;
    }

    const program = parser.produceAST(input);

    console.log("---------------AST-----------------\n")
    console.dir(program, {
      depth: null,
      colors: true,
    });


    console.log("---------------Result-----------------\n")
    const result = evaluate(program)
    console.log(result)
  }
};

repl();
