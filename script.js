const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';

    }else{

        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';

    }

});

/* SIMPLE CONTACT FORM MESSAGE */

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();

});