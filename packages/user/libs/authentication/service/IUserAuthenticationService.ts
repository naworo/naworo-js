
export interface IUserAuthenticationService{

    /**
     * 获取当前的授权token
     * @returns {string}
     */
    getToken():string | null;

    /**
     * 设置当前的授权token
     */
    setToken(token:string | null):void;

    /**
     * 登录
     */
    login(typeCode:string,content:Record<string,unknown>):Promise<any>;

    /**
     * 注册
     */
    register(typeCode:string,content:Record<string,unknown>):Promise<any>;

    /**
     * 退出登录
     */
    logout():Promise<any>;

    /**
     * 刷新 token
     */
    refreshToken():Promise<any>;

    /**
     * 校验 token
     * 适用于前端冷启动恢复登录态、网关回源校验等场景
     */
    validateToken():Promise<any>;

    /**
     * 获取当前登录账号 ID
     */
    getCurrentUserAccountId():Promise<any>;

    /**
     * 获取当前登录用户资料
     */
    getCurrentUserProfile():Promise<any>;

    /**
     * 获取当前登录会话
     */
    getCurrentSession():Promise<any>;

}
