// styling
const loginForm = document.querySelector(".login");
const signupForm = document.querySelector(".signup");
const signupBtn = document.querySelector("#signup");
const loginBtn = document.querySelector("#login");
const mainBody = document.querySelector(".main");
const logSubmitBtn = document.querySelector("#log-submit-btn");
const signSubmitBtn = document.querySelector("#sign-submit-btn");
const signuplinkbtn = document.querySelector(".signuplinkbtn");
const loginlinkbtn = document.querySelector(".loginlinkbtn");

// dy user name

let user = document.querySelector("#user");

signupBtn.addEventListener("click", () => {
  signupForm.style.transform = "scale(1) translate(-50%, -50%)";
  mainBody.style.filter = "blur(10px)";
  signupForm.style.filter = "blur(0px)";
  signupBtn.style.transform = "scale(0)";
  loginBtn.style.transform = "scale(1)";
});

signuplinkbtn.addEventListener("click", () => {
  loginForm.style.transform = "scale(0) translate(-50%, -50%)";
  signupForm.style.transform = "scale(1) translate(-50%, -50%)";
  mainBody.style.filter = "blur(10px)";
});

signSubmitBtn.addEventListener("click", () => {
  signupForm.style.transform = "scale(0) translate(-50%, -50%)";
  mainBody.style.filter = "blur(0px)";
});

loginBtn.addEventListener("click", () => {
  loginForm.style.transform = "scale(1) translate(-50%, -50%)";
  mainBody.style.filter = "blur(10px)";
  loginForm.style.filter = "blur(0px)";
  loginBtn.style.transform = "scale(0)";
  signupBtn.style.transform = "scale(1)";
});

logSubmitBtn.addEventListener("click", ()=>{
      loginForm.style.transform = "scale(0) translate(-50%, -50%)";
  mainBody.style.filter = "blur(0px)";
})

loginlinkbtn.addEventListener("click", () => {
  signupForm.style.transform = "scale(0) translate(-50%, -50%)";
  loginForm.style.transform = "scale(1) translate(-50%, -50%)";
  mainBody.style.filter = "blur(10px)";
});
// end styling

// login form

let signupUser = null;
let signupPassword= null;

signSubmitBtn.addEventListener("click", ()=>{
  signupUser = document.querySelector("#signup-user").value;
  signupPassword = document.querySelector("#signup-password").value;
  alert("Signup successful! Now you can login.")
})


logSubmitBtn.addEventListener("click", ()=>{
const loginUser = document.querySelector("#login-user").value;
const loginPassword = document.querySelector("#login-password").value;

  if(signupUser !== null && signupPassword !== null){
    if(signupUser === loginUser){
      if(signupPassword === loginPassword){
        alert(`Welcome ${loginUser}`);
        user.textContent = loginUser;
      } else{
        alert("Wrong Password");
      }
    } else{
      alert("Wrong UserName");
    }
  } else {
    alert("You Have To Sign Up First Before Login");
  }
})

// closebtn

const closebtn = document.querySelector(".closebtn");
closebtn.addEventListener("click",()=>{
  signupForm.style.transform = "scale(0) translate(-50%, -50%)";
        loginForm.style.transform = "scale(0) translate(-50%, -50%)";
  mainBody.style.filter = "blur(0px)";
})


