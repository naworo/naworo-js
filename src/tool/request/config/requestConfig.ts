import type { RequestConfigDomain } from "../../../domain/RequestConfigDomain";
import storage from "../../storage";

let requestConfig: RequestConfigDomain = {
    rootAddress: "http://localhost:31005",
    websocketAddress: "ws://localhost:31005",
    fileAddress: "http://localhost:31005/file/",
    fileUploadAddress: "http://localhost:31005/capability-file/capabilityFile/upload",
    getDefaultHeader(){
        return {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${storage.get("token")}`
        };
    },
    getStateCode(responseData){
        return responseData["stateCode"];
    },
    isSuccess(responseData){
        return !!responseData.success;
    },
    getMsg(responseData){
        return responseData["msg"];
    },
    getErrMsg(responseData){
        return responseData["errMsg"];
    },
    getData(responseData){
        return responseData["data"];
    }
}

export default requestConfig;