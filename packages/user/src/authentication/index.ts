import type { IUserAuthenticationService } from "./service/IUserAuthenticationService";
import UserAuthenticationServiceImpl from "./service/impl/UserAuthenticationServiceImpl";

class AuthenticationManager implements IUserAuthenticationService {
    impl: IUserAuthenticationService = new UserAuthenticationServiceImpl();

    setImpl(impl: IUserAuthenticationService): void {
        this.impl = impl;
    }

    getToken(): string | null {
        return this.impl.getToken();
    }

    setToken(token: string | null): void {
        this.impl.setToken(token);
    }

    login(
        typeCode: string,
        content: Record<string, unknown>
    ): Promise<any> {
        return this.impl.login(typeCode, content);
    }

    register(
        typeCode: string,
        content: Record<string, unknown>
    ): Promise<any> {
        return this.impl.register(typeCode, content);
    }

    logout(): Promise<any> {
        return this.impl.logout();
    }

    refreshToken(): Promise<any> {
        return this.impl.refreshToken();
    }

    validateToken(): Promise<any> {
        return this.impl.validateToken();
    }

    getCurrentUserAccountId(): Promise<any> {
        return this.impl.getCurrentUserAccountId();
    }

    getCurrentUserProfile(): Promise<any> {
        return this.impl.getCurrentUserProfile();
    }

    getCurrentSession(): Promise<any> {
        return this.impl.getCurrentSession();
    }
}

const authenticationManager: IUserAuthenticationService =
    new AuthenticationManager();

export default authenticationManager;
