const menubtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menubtnicon = menubtn.querySelector("i");

menubtn.addEventListener("click", () => {
    navlinks.classList.toggle("open");

    const isopen = navlinks.classList.contains("open");

    menubtnicon.setAttribute(
        "class",
        isopen ? "ri-close-line" : "ri-menu-line"
    );
});


navlinks.addEventListener("click", () => {
    navlinks.classList.remove("open");
    menubtnicon.setAttribute("class", "ri-menu-line");
});


const navsearch = document.getElementById("nav-search");

navsearch.addEventListener("click", () => {
    navsearch.classList.toggle("open");
});


// Scroll Reveal

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};


ScrollReveal().reveal(".header_image img", {
    ...scrollRevealOption,
    origin: "right",
});


ScrollReveal().reveal(".header_content > div", {
    ...scrollRevealOption,
    delay: 500,
});


ScrollReveal().reveal(".header_content h1", {
    ...scrollRevealOption,
    delay: 1000,
});


ScrollReveal().reveal(".header_content p", {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".deals_card", {
    ...scrollRevealOption,
    interval:500,
});
ScrollReveal().reveal(".about_image img", {
    ...scrollRevealOption,
    origin:"right",
});
ScrollReveal().reveal(".about_card", {
   duration:1000,
   interval:500,
   delay:500,
});


const swiper = new Swiper(".swiper", {
    loop: true,

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    autoplay: {
        delay: 3000,
    },
});