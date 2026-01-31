const btnE1 = document.querySelector(".btn");

btnE1.addEventListener("click",()=>{
   createPassword();
});

function createPassword(){
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 12;
    let password = "";  
    for(let i = 0; i<passwordLength;i++){
        const randomNum = Math.floor(Math.random()* chars.length);
        password += chars.substring(randomNum, randomNum +1);
    }
    const inputE1 = document.querySelector("#input");
    inputE1.value = password;

}
const alertContainerE1 = document.querySelector(".alert-container");

const copyIconE1 = document.querySelector(".fa-copy");
copyIconE1.addEventListener("click",()=>{
    const inputE1 = document.querySelector("#input");
    if(inputE1.value){
        inputE1.select();
        inputE1.setSelectionRange(0,9999); //for mobile devices
        navigator.clipboard.writeText(inputE1.value);
        document.execCommand("copy");
        alertContainerE1.innerText = "Password Copied!";
        setTimeout(() => {
            alertContainerE1.innerText = "";
        }
        , 2000);
    }
});
