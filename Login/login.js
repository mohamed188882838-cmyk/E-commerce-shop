
let userEmail = document.getElementById('userEmail');
let userPass = document.getElementById('userPass');
let signIn = document.getElementById('signIn');

let enteredName = localStorage.getItem('userName');
let enteredEmail = localStorage.getItem('userEmail');
let enteredPassword = localStorage.getItem('userPassword');

signIn.addEventListener('click' , function () {
    if (userEmail.value === "" || userPass.value === "") {
        alert("hello");
      } else {
        if ( userEmail.value == enteredEmail && userPass.value == enteredPassword ) {
            setTimeout( ()=> {
                window.location = '/index.html'
            } , 1500)
        }else{
            alert('User Wrong')
        }
      }
});

let register = document.getElementById("register");

register.addEventListener("click", function () {
    setTimeout( ()=>{
        location = "/Register/register.html";
      }, 1000);;
});


createAccount.addEventListener('click' , function () {
    setTimeout( ()=>{
        location = '/Register/register.html'
    } , 1000)
})