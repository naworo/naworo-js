declare global {
    let uni:
        | {
            request?: (...args: any[]) => any;
            getSystemInfoSync?: () => any;
            setClipboardData?: (...args: any[]) => any;
            uploadFile?: (...args: any[]) => any;
            showToast?: (...args: any[]) => any;
        }
        | any;
}

export {};
