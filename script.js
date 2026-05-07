loginmenu = document.getElementById("login");
recoverymenu = document.getElementById("recovery");
main = document.getElementById("main");

password = document.getElementById("psw");
wrong = document.getElementById("wrong");

enter = document.getElementById("enter");
recovery = document.getElementById("recovery");
back = document.getElementById("back");



pass="admin";

function Login(){
    if (password.value===pass){
        loginmenu.style.display = 'none'; 
        main.style.display = 'flex';
        password.style.borderColor = '#e0e0e0';
        password.placeholder = 'Введите пароль';
        password.value = '';
    }
    else {
        password.value = '';
        main.style.display = 'none';
        password.placeholder = 'Неверный пароль';
        password.style.borderColor = 'tomato';
    }
}
function Recovery(){
    loginmenu.style.display = 'none';
    recoverymenu.style.display = 'flex'; 
}
function Back(){
    loginmenu.style.display = 'flex';
    main.style.display = 'none';
    recoverymenu.style.display = 'none';
    password.value = ''; 
    password.style.borderColor = '#e0e0e0';
    password.placeholder = 'Введите пароль';
}
password.addEventListener("keydown", function(event) {
    if (event.key === "Enter"){event.preventDefault(); Login();}
})