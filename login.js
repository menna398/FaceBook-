let EmailInputt = document.getElementById("email-inputt");
let EmailLabell = document.getElementById("email-labell");

let PassInputt = document.getElementById("pass-inputt");
let PassLabell = document.getElementById("pass-labell");

function vali (){
    if(EmailInputt.value=="" || !EmailInputt.value.endsWith("@gmail.com")){
        EmailLabell.className="text-danger";
        EmailLabell.innerHTML=" - PLEASE ENTER A VALID EMAIL";
        return false;
    }
    else if(PassInputt.value==""){
        EmailLabell.className="";
        EmailLabell.innerHTML="";
        PassLabell.className="text-danger";
        PassLabell.innerHTML=" - PLEASE ENTER A PASSWORD";
        return false;
    }
    else{
        return true;
    }
}