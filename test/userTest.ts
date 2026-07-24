import user from "../packages/user"

function main() {
    user.authentication.login("usernameAndPassword",{
        username:"admin",
        password:"123456"
    }).then(response => {
        console.log(response);
    }).catch(error => {
        console.error('Error:',error);
    });
}

main();