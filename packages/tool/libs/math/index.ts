import type { IToolMathService, MathOperand } from "./service/IToolMathService";
import { ToolMathServiceImpl } from "./service/impl/ToolMathServiceImpl";

export type { MathOperand };

class MathManager implements IToolMathService {

    impl: IToolMathService = new ToolMathServiceImpl();

    setImpl(impl: IToolMathService): void {
        this.impl = impl;
    }

    add(arg1: MathOperand, arg2: MathOperand): number {
        return this.impl.add(arg1, arg2);
    }

    subtract(arg1: MathOperand, arg2: MathOperand): number {
        return this.impl.subtract(arg1, arg2);
    }

    multiply(arg1: MathOperand, arg2: MathOperand): number {
        return this.impl.multiply(arg1, arg2);
    }

    divide(arg1: MathOperand, arg2: MathOperand): number {
        return this.impl.divide(arg1, arg2);
    }

    addBatch(...args: MathOperand[]): number {
        return this.impl.addBatch(...args);
    }

    subtractBatch(...args: MathOperand[]): number {
        return this.impl.subtractBatch(...args);
    }

    multiplyBatch(...args: MathOperand[]): number {
        return this.impl.multiplyBatch(...args);
    }

    divideBatch(...args: MathOperand[]): number {
        return this.impl.divideBatch(...args);
    }

    calculate(expression: string): number {
        return this.impl.calculate(expression);
    }
}

const mathManager = new MathManager();

export default mathManager;
