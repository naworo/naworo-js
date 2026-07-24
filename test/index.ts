import tool from "../packages/tool/src/tool";
import type {BaseEntity} from "../packages/data-base/src/domain/BaseEntity"

async function main(){

    console.log(tool.math.divide(1.2,1.3));
    console.log(tool.math.calculate(`0.1+ 2/3 + 0.9`));
    console.log(new Date().getTime());
    console.log(tool.date.parse("2001年3月16日","yyyy年MM月dd日"));
    console.log(tool.date.toReadable(new Date().getTime()-1000*60*60*24*365));
    console.log(tool.date.getAge(new Date("2001-03-16")));
    console.log(tool.i18n.getCurrentLanguageCode());

    tool.i18n.setDictionaries([
        {
            code: "name",
            value: "名字",
            i18n: {
                data: {
                    "zh-CN": {
                        value: "名字"
                    },
                    "en-US": {
                        value: "Name"
                    }
                },
                sourceLanguageCode: "zh-CN"
            }
        },
    ]);

    console.log(tool.i18n.get("name","zh-CN"));

    let s = tool.i18n.zhToGlobal("名字");
    console.log(s)

    interface UserAccount extends BaseEntity {
        username?: string;
        password?: string;
    }

    let xiaoming: UserAccount = {
        username: "test",
        password: "123456",
    };

    tool.storage.set("selfTest",xiaoming,1000*6000);

    console.log(tool.storage.get("selfTest"));

// 用fetch测试接口
// fetch("https://jsonplaceholder.typicode.com/todos/1")
//     .then(response => response.json())
//     .then(json => console.log(json))
//     .catch(error => console.error('Error:', error));

    console.log(tool.util.generateUUID());

    console.log(tool.util.firstLetterUpper("hello world"));
    tool.request.config.rootAddress = "http://localhost:31005";

// await tool.request.send<any>({
//     url:"/user-authentication/userAuthentication/login",
//     method:"POST",
//     data:{
//         "typeCode":"usernameAndPassword",
//         "content":{
//             "username":"admin",
//             "password":"123456"
//         }
//     }
// }).then(response => {
//     console.log(response);
// }).catch(error => {
//     console.error('Error:',error);
// });

    tool.storage.set("token", "fymqVDJeOQy1UsElGXfVVDDBOq6xUSJZ1p2HeQUeYmg")

    await tool.request.post<any>("/projectTest/add",{
        "userAccountId":"019f15da-dcfd-7000-8c44-55ad81aea854",
        "name":"123"
    }).then(response => {
        console.log(response);
    }).catch(error => {
        console.error('Error:',error);
    });

    await tool.request.post<any>("/user-authentication/userContext/getCurrentSession",{
    }).then(response => {
        console.error('Response:',response)
        console.log(tool.util.sortJsonByKey(tool.util.deepCopy(response)));
    }).catch(error => {
        console.error('Error:',error);
    });

}

main().catch(console.error)