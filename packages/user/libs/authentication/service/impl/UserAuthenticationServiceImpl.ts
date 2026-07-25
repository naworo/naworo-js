import type { IUserAuthenticationService } from "../IUserAuthenticationService";
import tool from "@naworo-js/tool";


class UserAuthenticationServiceImpl implements IUserAuthenticationService {

    getToken(): string | null {
        return tool.storage.get("token");
    }

    setToken(token: string | null): void {
        tool.storage.set("token",token);
    }

    login(typeCode: string, content: Record<string, unknown>): Promise<any> {
        return new Promise((resolve, reject)=>{
            tool.request.post<any>("/user-authentication/userAuthentication/login",{
                typeCode,
                content
            }).then(response => {
                this.setToken(response.data.token);
                resolve(response.data);
            }).catch(error => {
                reject(error);
            })
        });
    }

    register(typeCode: string, content: Record<string, unknown>): Promise<any> {
        return new Promise((resolve, reject)=>{
            tool.request.post<any>("/user-authentication/userAuthentication/register",{
                typeCode,
                content
            }).then(response => {
                this.setToken(response.data.token);
                resolve(response.data);
            }).catch(error => {
                reject(error);
            });
        });
    }

    logout(): Promise<any> {
        return new Promise((resolve, reject)=>{
            tool.request.post<any>("/user-authentication/userAuthentication/logout").then(response => {
                this.setToken(null);
                resolve(response.data);
            }).catch(error => {
                reject(error);
            });
        });
    }

    refreshToken(): Promise<any> {
        return new Promise((resolve, reject)=>{
            tool.request.post<any>("/user-authentication/userAuthentication/refreshToken").then(response => {
                this.setToken(response.data.token);
                resolve(response.data);
            }).catch(error => {
                reject(error);
            });
        });
    }

    validateToken(): Promise<any> {
        return new Promise((resolve, reject)=>{
            tool.request.post<any>("/user-authentication/userAuthentication/validateToken").then(response => {
                this.setToken(response.data.token);
                resolve(response.data);
            }).catch(error => {
                reject(error);
            });
        });
    }

    getCurrentUserAccountId(): Promise<any> {
        return tool.request.post<any>("/user-authentication/userContext/getCurrentUserAccountId");
    }

    getCurrentUserProfile(): Promise<any> {
        return tool.request.post<any>("/user-authentication/userContext/getCurrentUserProfile");
    }

    getCurrentSession(): Promise<any> {
        return tool.request.post<any>("/user-authentication/userContext/getCurrentSession");
    }


}

export default UserAuthenticationServiceImpl;
