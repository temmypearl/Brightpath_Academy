console.log("We are Live");

const emailEle = document.getElementById("email");
const paswordEle = document.getElementById("password");
const ageEle = document.getElementById("age");
const registerBtnEle = document.getElementById("register");

const registerNameEle = document.getElementById("registerName");
const registerEmailEle = document.getElementById("registerEmail");
const registerPaswordEle = document.getElementById("registerPassword");
const registerAgeEle = document.getElementById("registerAge");
const signUpBtnEle = document.getElementById("registerBtn");

if (signUpBtnEle != null) {
  signUpBtnEle.addEventListener("click", (event) => {
    event.preventDefault();

    const registerName = registerNameEle.value;
    const registerEmail = registerEmailEle.value;
    const registerAge = parseInt(registerAgeEle.value);
    const registerPassword = registerPaswordEle.value;

    sessionStorage.setItem("name", registerName);
    sessionStorage.setItem("email", registerEmail);
    sessionStorage.setItem("age", registerAge);
    sessionStorage.setItem("password", registerPassword);

    location.assign("./cbt.html");
  });
}

if (registerBtnEle != null) {
  registerBtnEle.addEventListener("click", (event) => {
    event.preventDefault();
    const email = emailEle.value;
    const password = paswordEle.value;
    const age = parseInt(ageEle.value);

    const emailStorage = sessionStorage.getItem("email");
    const passwordStorage = sessionStorage.getItem("password");
    const ageStorage = sessionStorage.getItem("age");

    if (
      email == emailStorage &&
      password == passwordStorage &&
      age == ageStorage
    ) {
      location.assign("./cbt.html");
    } else {
      alert("Invalid Credentials");
    }
  });
}
