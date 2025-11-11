let users = ["riya","mouli", "gana"]
function logIn(userName, password){
  if(!users.includes(userName)){
    return "User Not Found, Please signup";
  }else if(password === "Emp@123"){
    return "Login Sucessfull....";
  }else{
    return "Wrong Password"
  }
}
console.log(logIn("mouli", "Emp@123"));
console.log(logIn("maha", "Emp@123"));
console.log(logIn("hanu", "Emp@123"));