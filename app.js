function signupHandler() {
    var firstName = document.getElementById("firstName")
    var lastName = document.getElementById("lastName")
    var email = document.getElementById("email")
    var password = document.getElementById("password")

    // console.log(firstName)
    // console.log(lastName)
    // console.log(email)
    // console.log(password)

    var userObj = {
        firstName : firstName.value ,
        lastName  : lastName.value ,
        email  : email.value,
        password : password.value,
  
    }

    // var arr = [userObj]
    // localStorage.setItem("users" , JSON.stringify(arr));

    var getUsers = localStorage.getItem("users")
    console.log(getUsers)
    
    if(getUsers == null){
        var arr = [userObj]
        localStorage.setItem("users",JSON.stringify(arr))
        alert("SIGN Up sucsesfully ")
    }else{

      
      var usersArr = JSON.parse(getUsers)
        console.log("usersArr", usersArr)

        for(var i=0 ; i< usersArr.length; i++){
            console.log(usersArr[i].email)
            if (userObj.email === usersArr[i].email) {
                alert("Email Address Already exist")
                return
            }
        }

        usersArr.push(userObj)
        console.log("update user array ", usersArr)

        localStorage.setItem ( "users",JSON.stringify(usersArr))
        alert("user sign up successfully ");
        window.location.href = "./index.html"




    }

}

function loginHandler(){
    var email = document.getElementById("email")
    var password = document.getElementById("password")

  var getUsers =  JSON.parse( localStorage.getItem("users"))
  console.log("getUsers",getUsers)
  
  if(!getUsers){
   alert("invalid email or password ")
   return
  }
 
   for (var userObj of getUsers) {
        // console.log("userObj", userObj.email)
        // console.log("userObj", userObj.password)
        if (userObj.email === email.value &&
            userObj.password === password.value) {
            localStorage.setItem("userLogin", JSON.stringify(userObj))
            alert("LOGIN Successfully!")
            window.location.href = "./login.html"

            return
        }
    }
    alert("invalid email or password")


}
