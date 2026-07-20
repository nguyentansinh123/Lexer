import { ValueTypes, RuntimeVal, NumberVal, NullVal } from "./values";
import {
  BinaryExpr,
  NodeType,
  NullLiteral,
  NumericLiteral,
  Stmt,
  Program,
} from "../ast";

const evaluate_program = (program: Program): RuntimeVal => {
  let lastEvaluated: RuntimeVal = {
    type: "null",
    value: "null",
  } as NullVal;

  for (const statement of program.body) {
    lastEvaluated = evaluate(statement);
  }

  return lastEvaluated;
};

const evaluate_binary_expr = (binop: BinaryExpr): RuntimeVal => {
  const leftHandSide = evaluate(binop.left);
  const rightHandSide = evaluate(binop.right);

  if (rightHandSide.type == "number" && leftHandSide.type == "number") {
    return eval_numeric_binary_expr(
      leftHandSide as NumberVal,
      rightHandSide as NumberVal,
      binop.operator,
    );
  }

  return { type: "null", value: "null" } as NullVal;
};

const eval_numeric_binary_expr = (
  lhs: NumberVal,
  rhs: NumberVal,
  operator: string,
): NumberVal => {
  let result: number;
  if (operator == "+") {
    result = lhs.value + rhs.value;
  } else if (operator == "-") {
    result = lhs.value - rhs.value;
  } else if (operator == "*") {
    result = lhs.value * rhs.value;
  } else if (operator == "/") {
    result = lhs.value / rhs.value;
  } else {
    result = lhs.value % rhs.value;
  }

  return { value: result, type: "number" };
};

export function evaluate(astNode: Stmt): RuntimeVal {
  switch (astNode.kind) {
    case "NumericLiteral":
      return {
        value: (astNode as NumericLiteral).value,
        type: "number",
      } as NumberVal;

    case "NullLiteral":
      return { value: "null", type: "null" } as NullVal;

    case "BinaryExpr":
      return evaluate_binary_expr(astNode as BinaryExpr);
    case "Program":
      return evaluate_program(astNode as Program);

    default:
      console.error(
        "This AST Node has not yet been setup for interpretation.",
        astNode,
      );

      process.exit(1);
  }
}
