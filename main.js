

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});
const header = document.querySelector("header");
window.addEventListener("scroll", ()=>{
    header.classList.toggle("sticky", window.scrollY > 0);
});

function loadPage(page){
fetch(page)
.then(res =>res.text())
.then(data =>{
    document.getElementById(".collections").innerHTML = data;
    window.scrollTo(0,0);
})
.catch(err => console.error("Error loading page:",err));
}
