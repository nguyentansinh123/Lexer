import { readFileSync } from "node:fs";

export enum TokenType {
  Null,
  Number, // 0
  Identifier, // 1
  Equals, // 2
  OpenParen, // 3
  CloseParen, // 4
  BinaryOperator, // 5
  Let, // 6
  EOF, // 7. End of file
}

const KEYWORD: Record<string, TokenType> = {
  let: TokenType.Let,
  null: TokenType.Null,
};

export interface Token {
  value: string;
  type: TokenType;
}

const token = (value = "", type: TokenType): Token => {
  return { value, type };
};

const isalpha = (src: string) => {
  return src.toUpperCase() != src.toLowerCase();
};

const isskipable = (str: string) => {
  return str == " " || str == "\n" || str == "\t";
};

const isint = (str: string) => {
  const c = str.charCodeAt(0);
  const bounds = ["0".charCodeAt(0), "9".charCodeAt(0)];
  return c >= bounds[0] && c <= bounds[1];
};

export const tokenize = (source: string): Token[] => {
  const tokens = new Array<Token>();
  const src = source.split("");

  while (src.length > 0) {
    if (src[0] == "(") {
      tokens.push(token(src.shift(), TokenType.OpenParen));
    } else if (src[0] == ")") {
      tokens.push(token(src.shift(), TokenType.CloseParen));
    } else if (
      src[0] == "+" ||
      src[0] == "-" ||
      src[0] == "*" ||
      src[0] == "%" ||
      src[0] == "/"
    ) {
      tokens.push(token(src.shift(), TokenType.BinaryOperator));
    } else if (src[0] == "=") {
      tokens.push(token(src.shift(), TokenType.Equals));
    } else {
      // handle multi characters too lazy to implement for now
      //number token
      if (isint(src[0])) {
        let num = "";
        while (src.length > 0 && isint(src[0])) {
          num += src.shift();
        }
        tokens.push(token(num, TokenType.Number));
      } else if (isalpha(src[0])) {
        //identifier token
        let iden = "";
        while (src.length > 0 && isalpha(src[0])) {
          iden += src.shift();
        }
        //reserve keywords
        const reserve = KEYWORD[iden];
        if (typeof reserve == "number") {
          tokens.push(token(iden, TokenType.Identifier));
        } else {
          tokens.push(token(iden, reserve));
        }
      } else if (isskipable(src[0])) {
        src.shift();
      }else{
        console.log("Unrecognize character found in source : ", src[0])
        process.exit(1)
      }
    }
  }

  tokens.push({value: "EndOfFile", type: TokenType.EOF})
  return tokens;
};


const source = readFileSync("./test.txt", "utf8")
for (const token of tokenize(source)){
  console.log(token)
}










