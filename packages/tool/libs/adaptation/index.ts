/**
 * 环境：uniapp/vue/vue3/react/taro
 */
export default {
    isUniapp(): boolean {
        try{
            // 条件1：判断typeof uni !== 'undefined'
            let c1 = typeof uni !== 'undefined'
            // 条件2：判断uni.getSystemInfoSync()是否存在
            let c2 = typeof uni?.getSystemInfoSync === 'function'
            // 条件3：判断uni.request是否存在
            let c3 = typeof uni?.request === 'function'
            // 条件4：判断uni.showToast是否存在
            let c4 = typeof uni?.showToast === 'function'
            return c1 && c2 && c3 && c4;
        }catch (e) {
            return false;
        }
    }
};