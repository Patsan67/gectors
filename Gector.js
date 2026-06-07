const form = document.getElementById("feedbackForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const message =
        document.getElementById("message").value;

    const result =
        document.getElementById("result");

    if(
        name === "" ||
        email === "" ||
        message === ""
    ){
        result.innerHTML =
        "Заполните все поля!";
        result.style.color = "red";
        return;
    }

    result.innerHTML =
    "Спасибо, " +
    name +
    "! Ваше сообщение отправлено.";

    result.style.color = "green";

    form.reset();
});