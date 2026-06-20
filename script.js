function scrollToMenu() {

    document
    .getElementById("flavors")
    .scrollIntoView({
        behavior:"smooth"
    });
}

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    document
    .getElementById("successMsg")
    .innerText =
    "Thank you! We will contact you soon.";

    this.reset();
});