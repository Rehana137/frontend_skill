function validatelogin(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    if(username==="student"&& password==="12345"){
        document.getElementById("message").innerHTML="Login successful! Welcome Student.";
        document.getElementById ("message").style.color="green";
    }else{
        document.getElementById("message").innerHTML="invalid username or password.";
        document.getElementById ("message").style.color="red";

    }
    return false;


} 