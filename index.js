let users =[];
function userNumbers(numberOfUsers){return numberOfUsers;}
function addUser(){
    var userNum = userNumbers(prompt("number of users"));

    let usersDetails;
    for(let i = 0 ; i < userNum ; i++){
        usersDetails = {

            userName:prompt("Enter your name"),
            Id : prompt("Enter your Id"),
            balance:  prompt("Enter Balance"),
        }
        users.push(usersDetails);
    }
            console.log("After Adding: " , users);

}
function editUserBalanceById(id , newBalance){
    let index = users.findIndex(item => item.Id == id);
    users[index].balance = newBalance;
            console.log("After newBalance: " , users);

}
function deleteUserById(id){
        let index = users.findIndex(item => item.Id == id);
        users.splice(index , 1);
        console.log("After Delete: " , users);
        
}
addUser();
editUserBalanceById(prompt("id to edit balance"),prompt("New Balance"));
deleteUserById(prompt("id to delete"));
