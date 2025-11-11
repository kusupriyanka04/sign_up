let users = ["riya","mouli", "gana"]
function signUp(userName){
  if(users.includes(userName)){
    return "user Already Registered, Please Login";
  }else{
    users.push(userName);
    return "Signup Sucessfull, Please Login";
  }
}
console.log(signUp("riya"));
console.log(signUp("hanu"));