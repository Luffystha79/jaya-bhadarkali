const menu = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const navLinks = document.getElementById("nav-links");


if(menu && closeMenu && navLinks){

    // Open menu
    menu.addEventListener("click",(event)=>{

        navLinks.classList.add("show");

        menu.style.display = "none";
        closeMenu.style.display = "block";

    });


    // Close menu
    closeMenu.addEventListener("click",(event)=>{

        navLinks.classList.remove("show");

        menu.style.display = "block";
        closeMenu.style.display = "none";

    });


    // Close after clicking a page link
    const links = document.querySelectorAll("#nav-links a");

    links.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("show");

        if(window.innerWidth <= 768){

            menu.style.display = "block";
            closeMenu.style.display = "none";
     } });

    });

}


// Dark Mode

const darkBtn = document.getElementById("darkModeBtn");
if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");

    });

}


// Back To Top Button

const topBtn = document.getElementById("topBtn");
if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"

        });

    });

}

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentImage = 0;

if (lightbox && lightboxImg) {

    galleryImages.forEach((img) => {

      img.addEventListener("click", () => {

    // Close mobile menu
    navLinks.classList.remove("show");


    // Reset menu buttons
    if(window.innerWidth <= 768){

        closeMenu.style.display = "none";
        menu.style.display = "block";

    }


    // Open image
    lightbox.style.display = "flex";

    currentImage = Array.from(galleryImages).indexOf(img);

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

});
    });

    lightboxImg.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            lightbox.style.display = "none";

        }

    });

}

const links = document.querySelectorAll("#nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

document.addEventListener("click", (event) => {

    if (
        navLinks.classList.contains("show") &&
        !navLinks.contains(event.target) &&
        !menu.contains(event.target)&&
        !closeMenu.contains(event.target)
    ) {
        navLinks.classList.remove("show");
         closeMenu.style.display = "none";
        menu.style.display = "block";

    }

});

if(closeMenu){

closeMenu.addEventListener("click",()=>{

    navLinks.classList.remove("show");

    if(window.innerWidth <= 768){

        closeMenu.style.display = "none";
        menu.style.display = "block";

    }

});

}

if(nextBtn && prevBtn){

    nextBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        currentImage++;

        if(currentImage >= galleryImages.length){
            currentImage = 0;
        }

        lightboxImg.src = galleryImages[currentImage].src;

    });


    prevBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        currentImage--;

        if(currentImage < 0){
            currentImage = galleryImages.length - 1;
        }

        lightboxImg.src = galleryImages[currentImage].src;

    });

}