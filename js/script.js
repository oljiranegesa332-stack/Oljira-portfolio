// Navbar Shadow on Scroll

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
    }else{
        header.style.boxShadow = "none";
    }
});


// Typing Effect

const text = [
    "Computer Science Student",
    "Web Developer",
    "Cyber Security Enthusiast",
    "Software Engineering Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;

        setTimeout(type, 1500);
    }else{
        setTimeout(type, 100);
    }

})();


// Reveal Animation

const reveals = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){
            section.classList.add("active");
        }

    });

});