let inputName = document.getElementById("name");
let wrongName = document.getElementById("wrongName");

let inputEmail = document.getElementById("email");
let wrongEmail = document.getElementById("wrongEmail");

let inputPassword = document.getElementById("pass");
let wrongPassword = document.getElementById("wrongPass");

let signUp = document.getElementById("signUp");

function validateName() {
  var regexName = /^[A-Z][a-z0-9_]{3,8}/;
  var x = regexName.test(inputName.value);
  console.log(x);
  if (x) {
    inputName.classList.remove("is-invalid");
    inputName.classList.add("is-valid");
    wrongName.classList.add("d-none");
    return true;
  } else {
    inputName.classList.remove("is-valid");
    inputName.classList.add("is-invalid");
    wrongName.classList.remove("d-none");
    return false;
  }
}

function validateEmail() {
  var regexEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  var y = regexEmail.test(inputEmail.value);
  console.log(y);
  if (y) {
    inputEmail.classList.remove("is-invalid");
    inputEmail.classList.add("is-valid");
    wrongEmail.classList.add("d-none");
    return true;
  } else {
    inputEmail.classList.remove("is-valid");
    inputEmail.classList.add("is-invalid");
    wrongEmail.classList.remove("d-none");
    return false;
  }
}

function validatePassword() {
  var regexPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/;
  var z = regexPassword.test(inputPassword.value);
  console.log(z);
  if (z) {
    inputPassword.classList.remove("is-invalid");
    inputPassword.classList.add("is-valid");
    wrongPassword.classList.add("d-none");
    return true;
  } else {
    inputPassword.classList.remove("is-valid");
    inputPassword.classList.add("is-invalid");
    wrongPassword.classList.remove("d-none");
    return false;
  }
}

signUp.addEventListener('click' , function () {
    if (inputName.value === "" || inputEmail.value === "" || inputPassword.value === "") {
        console.log('Hello');
    }else{
        localStorage.setItem('userName' , inputName.value);
        localStorage.setItem('userEmail' , inputEmail.value);
        localStorage.setItem('userPassword' , inputPassword.value);
    }
});

let userName = localStorage.setItem("userName", inputName.value);
let useEmail = localStorage.setItem("userEmail", inputEmail.value);
let userPassword = localStorage.setItem("userPassword", inputPassword.value);

signUp.addEventListener("click", function () {
  if (validateEmail() && validateName() && validatePassword()) {
    setTimeout( ()=>{
        location = '/Login/login.html'
    }, 1000)
  } else {
    alert('Not Valid')
  }
});


let login = document.getElementById("login");
login.addEventListener("click", function () {
  setTimeout( ()=>{
      location = "/Login/login.html";
    }, 1000);;
});

let haveAccount = document.getElementById('haveAccount');

haveAccount.addEventListener('click' , function () {
  setTimeout( ()=>{
    location = '/Login/login.html'
  } , 1000)
})