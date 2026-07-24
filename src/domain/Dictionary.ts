import type {BaseEntity} from "./BaseEntity";

export interface Dictionary extends BaseEntity{

    /** 字典编码 */
    code: string | null;

    /** 字典值 */
    value: string | null;

}