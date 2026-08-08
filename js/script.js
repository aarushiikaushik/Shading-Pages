const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((element)=>{

    observer.observe(element);

});

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(event){

event.preventDefault();

const name=document.getElementById("name").value;

const email=document.getElementById("email").value;

const eventType=document.getElementById("event").value;

const message=document.getElementById("message").value;

const formMessage=document.getElementById("formMessage");

if(name==="" || email==="" || eventType==="" || message===""){

formMessage.innerText="⚠ Please fill in all fields.";

formMessage.style.color="red";

}else{

formMessage.innerText="✅ Thank you! Your message has been received.";

formMessage.style.color="green";

}

});

}

// FAQ Toggle

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if (answer.style.display === "block") {

            answer.style.display = "none";

        } else {

            answer.style.display = "block";

        }

    });

});

// =========================
// EmailJS Initialization
// =========================

emailjs.init({
    publicKey: "-549Nc0jFiVJdypO3",
});

// =========================
// Contact Form
// =========================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_6co65gf",
            "template_584jysl",
            this
        )
        .then(function () {

            alert("✅ Thank you! Your message has been sent successfully.");

            contactForm.reset();

        })
        .catch(function (error) {

            alert("❌ Something went wrong. Please try again.");

            console.error(error);

        });

    });

}
