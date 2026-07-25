export type MathOperand = number;

export interface IToolMathService {
    /**
     * 精确加法。
     *
     * <p>用于规避 JavaScript 原生浮点运算中常见的精度误差，
     * 例如 {@code 0.1 + 0.2} 这类场景。
     *
     * @param arg1 左操作数
     * @param arg2 右操作数
     * @returns 相加后的结果
     */
    add(arg1: MathOperand, arg2: MathOperand): number;

    /**
     * 精确减法。
     *
     * <p>会先按统一精度规则处理两个操作数，
     * 再执行减法运算，尽量避免直接使用原生减法带来的精度偏差。
     *
     * @param arg1 被减数
     * @param arg2 减数
     * @returns 相减后的结果
     */
    subtract(arg1: MathOperand, arg2: MathOperand): number;

    /**
     * 精确乘法。
     *
     * <p>适合金额、比例、尺寸等对小数精度较敏感的前端计算场景。
     *
     * @param arg1 左操作数
     * @param arg2 右操作数
     * @returns 相乘后的结果
     */
    multiply(arg1: MathOperand, arg2: MathOperand): number;

    /**
     * 精确除法。
     *
     * <p>当除数为 {@code 0} 时应抛出异常，
     * 调用方需要自行保证输入合法，或在外层做好错误处理。
     *
     * @param arg1 被除数
     * @param arg2 除数
     * @returns 相除后的结果
     */
    divide(arg1: MathOperand, arg2: MathOperand): number;

    /**
     * 批量加法。
     *
     * <p>会从左到右依次累加所有参数。
     * 当参数为空时，返回 {@code 0}。
     *
     * @param args 参与相加的数字列表
     * @returns 累加结果
     */
    addBatch(...args: MathOperand[]): number;

    /**
     * 批量减法。
     *
     * <p>以第一个参数作为初始值，
     * 再依次减去后续参数。
     * 当参数为空时，返回 {@code 0}。
     *
     * @param args 参与相减的数字列表
     * @returns 连续相减后的结果
     */
    subtractBatch(...args: MathOperand[]): number;

    /**
     * 批量乘法。
     *
     * <p>会从左到右依次相乘所有参数。
     * 当参数为空时，返回 {@code 1}。
     *
     * @param args 参与相乘的数字列表
     * @returns 累乘结果
     */
    multiplyBatch(...args: MathOperand[]): number;

    /**
     * 批量除法。
     *
     * <p>以第一个参数作为初始值，
     * 再依次除以后续参数。
     * 当参数为空时，返回 {@code 1}。
     *
     * @param args 参与相除的数字列表
     * @returns 连续相除后的结果
     */
    divideBatch(...args: MathOperand[]): number;

    /**
     * 计算算术表达式。
     *
     * <p>当前支持：
     * 加减乘除、括号、一元正负号以及表达式中的空白字符。
     *
     * <p>例如：
     * {@code 1 + 2 * 3}
     * {@code (10.5 - 2) / 4}
     * {@code -3 + (+2.5 * 8)}
     *
     * @param expression 算术表达式字符串
     * @returns 表达式计算结果
     */
    calculate(expression: string): number;
}
