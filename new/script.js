function validateform(){
    let name = document.getElementById("name").Value;
    let email= document.getElementById("email").Value;
   let subject = document.getElementById("subject").Value;
 let message = document.getElementById("message").Value;
}
if(email.indexof("@")===-1||email.indexof(".")===-1){
    alert("")
    return false;
}
