import type {
    IToolMathService,
    MathOperand
} from "../IToolMathService";

export class ToolMathServiceImpl implements IToolMathService {

    decimalLength(value: number): number {
        const text = value.toString();
        const exponentIndex = text.search(/e/i);

        if (exponentIndex >= 0) {
            const [base, exponentText] = text.split(/e/i);
            const exponent = Number(exponentText);
            const fractionLength = base.includes(".")
                ? base.split(".")[1].length
                : 0;

            return Math.max(0, fractionLength - exponent);
        }

        return text.includes(".")
            ? text.split(".")[1].length
            : 0;
    }

    normalizeNumber(value: number): number {
        if (!Number.isFinite(value)) {
            throw new TypeError(
                `Expected a finite number, received ${value}`
            );
        }

        return value;
    }

    integerize(
        value: number
    ): { integer: number; scale: number } {
        const normalized = this.normalizeNumber(value);
        const digits = this.decimalLength(normalized);
        const scale = 10 ** digits;

        return {
            integer: Math.round(normalized * scale),
            scale
        };
    }

    add(arg1: MathOperand, arg2: MathOperand): number {
        const left = this.integerize(arg1);
        const right = this.integerize(arg2);
        const scale = Math.max(left.scale, right.scale);

        return (
            left.integer * (scale / left.scale) +
            right.integer * (scale / right.scale)
        ) / scale;
    }

    subtract(arg1: MathOperand, arg2: MathOperand): number {
        return this.add(arg1, -arg2);
    }

    multiply(arg1: MathOperand, arg2: MathOperand): number {
        const left = this.integerize(arg1);
        const right = this.integerize(arg2);

        return (
            left.integer * right.integer
        ) / (left.scale * right.scale);
    }

    divide(arg1: MathOperand, arg2: MathOperand): number {
        const divisor = this.normalizeNumber(arg2);

        if (divisor === 0) {
            throw new RangeError("Cannot divide by zero");
        }

        const left = this.integerize(arg1);
        const right = this.integerize(divisor);

        return (
            left.integer / right.integer
        ) * (right.scale / left.scale);
    }

    addBatch(...args: MathOperand[]): number {
        return args.reduce(
            (result, item) => this.add(result, item),
            0
        );
    }

    subtractBatch(...args: MathOperand[]): number {
        if (args.length === 0) {
            return 0;
        }

        return args.slice(1).reduce(
            (result, item) => this.subtract(result, item),
            args[0]
        );
    }

    multiplyBatch(...args: MathOperand[]): number {
        return args.reduce(
            (result, item) => this.multiply(result, item),
            1
        );
    }

    divideBatch(...args: MathOperand[]): number {
        if (args.length === 0) {
            return 1;
        }

        return args.slice(1).reduce(
            (result, item) => this.divide(result, item),
            args[0]
        );
    }

    calculate(expression: string): number {
        let index = 0;

        const skipWhitespace = (): void => {
            while (
                index < expression.length &&
                /\s/.test(expression[index])
            ) {
                index += 1;
            }
        };

        const match = (char: string): boolean => {
            if (expression[index] === char) {
                index += 1;
                return true;
            }

            return false;
        };

        const expect = (char: string): void => {
            skipWhitespace();

            if (!match(char)) {
                throw new Error(
                    `Expected '${char}' but found '${
                        expression[index] ?? "EOF"
                    }' at position ${index}`
                );
            }
        };

        const parseExpression = (): number => {
            skipWhitespace();
            let value = parseTerm();

            while (true) {
                skipWhitespace();

                if (match("+")) {
                    value = this.add(value, parseTerm());
                } else if (match("-")) {
                    value = this.subtract(value, parseTerm());
                } else {
                    return value;
                }
            }
        };

        const parseTerm = (): number => {
            skipWhitespace();
            let value = parseFactor();

            while (true) {
                skipWhitespace();

                if (match("*")) {
                    value = this.multiply(value, parseFactor());
                } else if (match("/")) {
                    value = this.divide(value, parseFactor());
                } else {
                    return value;
                }
            }
        };

        const parseFactor = (): number => {
            skipWhitespace();

            if (match("+")) {
                return parseFactor();
            }

            if (match("-")) {
                return this.subtract(0, parseFactor());
            }

            if (match("(")) {
                const value = parseExpression();
                expect(")");
                return value;
            }

            const start = index;
            let dotCount = 0;

            while (index < expression.length) {
                const char = expression[index];

                if (char >= "0" && char <= "9") {
                    index += 1;
                    continue;
                }

                if (char === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        break;
                    }
                    index += 1;
                    continue;
                }

                break;
            }

            const token = expression.slice(start, index);
            const number = Number(token);

            if (token.length === 0 || Number.isNaN(number)) {
                throw new Error(
                    `Number expected but not found at position ${start}`
                );
            }

            return number;
        };

        const result = parseExpression();
        skipWhitespace();

        if (index !== expression.length) {
            throw new Error(
                `Unexpected character '${expression[index]}' at position ${index}`
            );
        }

        return result;
    }
}
