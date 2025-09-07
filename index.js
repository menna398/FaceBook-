var FirstNameInput = document.getElementById("first-name-input");
var FirstNameLabel = document.getElementById("first-name-label");

var LastNameInput = document.getElementById("last-name-input");
var LastNameLabel = document.getElementById("last-name-label");

var EmailInput = document.getElementById("email-input");
var EmailLabel = document.getElementById("email-label");

var PhoneInput = document.getElementById("phone-input");
var PhoneLabel = document.getElementById("phone-label");

var PassInput = document.getElementById("pass-input");
var PassLabel = document.getElementById("pass-label");

var CONFIRMPassInput = document.getElementById("confirm-pass-input");
var CONFIRMPassLabel = document.getElementById("confirm-pass-label");

var GenderLabel = document.getElementById("gender-label");
var MaleInput = document.getElementById("gender-male-label");
var FemaleInput = document.getElementById("gender-femal-label");

var BirthInput = document.getElementById("birt-input");
var BirthLabel = document.getElementById("birth-label");

function validation(){
   
    if(FirstNameInput.value==""){
        FirstNameLabel.className="text-danger";
        FirstNameLabel.innerHTML=" - PLEASE ENTER A VALID FIRST NAME";
        return false;
    }
   
    else if(LastNameInput.value==""){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="Last Name : ";
        LastNameLabel.className="text-danger";
        LastNameLabel.innerHTML=" - PLEASE ENTER A VALID LAST NAME";
        return false;
    }
   
    else if(EmailInput.value=="" || !EmailInput.value.endsWith("@gmail.com")){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-danger";
        EmailLabel.innerHTML=" - PLEASE ENTER A VALID EMAIL";
        return false;
    }
    else if(PhoneInput.value== "" || !(PhoneInput.value.startsWith("011") || PhoneInput.value.startsWith("012") || PhoneInput.value.startsWith("015")) ){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-primary";
        EmailLabel.innerHTML="Email : ";
        PhoneLabel.className="text-danger";
        PhoneLabel.innerHTML=" - PLEASE ENTER A VALID PHONE NUMBER";
        return false;
    }
    else if(PhoneInput.value.length!=11){
        PhoneLabel.innerHTML=" - Please enter a complete phone number (11 digits)";
        return false;
    }
    else if(PassInput.value==""){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-primary";
        EmailLabel.innerHTML="Email : ";
        PhoneLabel.className="text-primary";
        PhoneLabel.innerHTML="Phone Number : ";
        PassLabel.className="text-danger";
        PassLabel.innerHTML=" - PLEASE ENTER A PASSWORD";
        return false;
    }
    else if(PassInput.value.length<8){
        PassLabel.innerHTML=" - PLEASE ENTER 8 CHARCTERS OR MORE ";
        return false;
    }
    else if(CONFIRMPassInput.value==""){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-primary";
        EmailLabel.innerHTML="Email : ";
        PhoneLabel.className="text-primary";
        PhoneLabel.innerHTML="Phone Number : ";
        PassLabel.className="text-primary";
        PassLabel.innerHTML="Password : ";
        CONFIRMPassLabel.className="text-danger";
        CONFIRMPassLabel.innerHTML=" - PLEASE ENTER A PASSWORD";
        return false;
    }
    else if (CONFIRMPassInput.value != PassInput.value){
        CONFIRMPassLabel.innerHTML=" - PLEASE ENTER THE SAME PASSWORD";
        return false;
    }
    else if (!MaleInput.checked && !FemaleInput.checked ){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-primary";
        EmailLabel.innerHTML="Email : ";
        PhoneLabel.className="text-primary";
        PhoneLabel.innerHTML="Phone Number : ";
        PassLabel.className="text-primary";
        PassLabel.innerHTML="Password : ";
        CONFIRMPassLabel.className="text-primary";
        CONFIRMPassLabel.innerHTML="Confirm Password : ";
        GenderLabel.className="text-danger";
        GenderLabel.innerHTML=" - PLEASE ENTER YOUR GENDER";
        return false ;
    }
    else if (BirthInput.value==""){
        FirstNameLabel.className="text-primary";
        FirstNameLabel.innerHTML="First Name : ";
        LastNameLabel.className="text-primary";
        LastNameLabel.innerHTML="Last Name : ";
        EmailLabel.className="text-primary";
        EmailLabel.innerHTML="Email : ";
        PhoneLabel.className="text-primary";
        PhoneLabel.innerHTML="Phone Number : ";
        PassLabel.className="text-primary";
        PassLabel.innerHTML="Password : ";
        CONFIRMPassLabel.className="text-primary";
        CONFIRMPassLabel.innerHTML="Confirm Password : ";
        GenderLabel.className="text-primary";
        GenderLabel.innerHTML="Gender : ";
        BirthLabel.className="text-danger";
        BirthLabel.innerHTML=" - PLEASE ENTER YOUR BIRTHDAY ";
        return false;
    }
    else{
        return true;
    }
}

