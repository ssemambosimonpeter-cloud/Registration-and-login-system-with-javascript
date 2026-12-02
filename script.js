//registration or sign in form
function form(){
    let fullname = document.getElementById("fullname").value;
    let registrationnumber = document.getElementById("registrationnumber");
    let email = document.getElementById("email").value;
    let gender = document.getElementById("gender").value;
    let year = document.getElementById("year").value;
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;
    let confirmpassword = document.getElementById("confirmpassword").value;
   
    if(fullname == "" ||
        registrationnumber == "" ||
        email == "" ||
        gender == "" ||
        year == "" ||
        course == "" ||
        password == "" ||
        confirmpassword == ""){
            document.getElementById("message").innerHTML = "ALL FIELDS MUST BE FILLED";
            //alert("ALL FIELDS MUST ENTERED");
            return false;

        }
        //password length
        if(password.length < 6){
            document.getElementById("message").innerHTML = "you must fill atleast 6 characters";
            alert("you must fill atleast 6 characters")
            return false;
        }
        if(password != confirmpassword){
            document.getElementById("message").innerHTML = "wrong password";
            return false;
        }
        

        document.getElementById("message").innerHTML = "succesfully registered";
        alert("successfully registered");
        return false;
}
//.................................................
//password show 
function show(){
    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }
    else{
        password.type = "password";

    }
}
//confirm password show
function confirmShow(){
    let confirmpassword = document.getElementById("confirmpassword");

    if(password.type === "password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
    

}

//..................................................
//login form 
function formFunction(){
     let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;


    if(username == "" ||  password == ""){
        document.getElementById("text").innerHTML = "All fields must be filled";

        return false;

        
     }
        
      if(username == "admin"  && password == "12345"){
         document.getElementById("text").innerHTML = "Login successful";

        
      }
       
     else{
        document.getElementById("text").innerHTML = "Wrong username or password";
        return false;
     }


    document.getElementById("text").innerHTML = "LOGIN SUCCESSFULLY";
    alert("LOGIN SUCCESSFULLY");
    return false;

    
}
//login password show
function loginShow(){
    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
}
//loader......
setTimeout (() => {
    wrapper.style.display = "none";

}, 500);
   
