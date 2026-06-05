const welcome = document.getElementById("welcomeModal");
const login = document.getElementById("loginModal");
const signup = document.getElementById("signupModal");

window.addEventListener("load", () => {
    setTimeout(() => {
        welcome.classList.add("active");
    }, 1500);
});

document.getElementById("showLogin").onclick = () => {
    welcome.classList.remove("active");
    login.classList.add("active");
};

document.getElementById("showSignup").onclick = () => {
    welcome.classList.remove("active");
    signup.classList.add("active");
};

document.getElementById("loginToSignup").onclick = () => {
    login.classList.remove("active");
    signup.classList.add("active");
};

document.getElementById("signupToLogin").onclick = () => {
    signup.classList.remove("active");
    login.classList.add("active");
};

document.querySelector(".close").onclick = () => {
    welcome.classList.remove("active");
};

document.querySelector(".close-login").onclick = () => {
    login.classList.remove("active");
};

document.querySelector(".close-signup").onclick = () => {
    signup.classList.remove("active");
};