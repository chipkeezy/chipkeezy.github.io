const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
if (window.gsap && window.ScrollTrigger && !reduceMotion.matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray("section:not(.hero)").forEach(section => {
        gsap.from(section, {
            opacity: 0, y: 40, duration: 0.8,
            scrollTrigger: { trigger: section, start: "top 95%", once: true }
        });
    });
}

const featured = artworks.find(a => a.featured);

if(featured){
  
document.querySelector("#featured h2").textContent = featured.title;

document.querySelector(".featured-image img").src = featured.image;

document.querySelector(".featured-image img").alt = featured.title;

document.querySelector(".featured-story").textContent = featured.story || "";
document.querySelector("#featured .section-header p").hidden = true;
setArtworkLink(document.querySelector("#featured .btn"), featured);

const labels = document.querySelectorAll(".museum-label .label strong");

labels[0].textContent = featured.status.toUpperCase();
labels[1].textContent = featured.medium;
labels[2].textContent = featured.dimensions;
labels[3].textContent = featured.price;

}

/*==================================================
HERO PARALLAX
==================================================*/

const hero=document.querySelector(".hero");

if(matchMedia("(min-width: 901px) and (hover: hover)").matches && !reduceMotion.matches){

window.addEventListener("mousemove",(e)=>{

const x=(e.clientX/window.innerWidth-.5)*12;

const y=(e.clientY/window.innerHeight-.5)*12;

hero.style.backgroundPosition=`calc(50% + ${x}px) calc(50% + ${y}px)`;

});

}

const menuButton = document.querySelector(".menu-btn");
const menu = document.querySelector(".mobile-menu");
function setMenu(open) {
    menu.classList.toggle("active", open);
    menu.inert = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menuButton.addEventListener("click", () => setMenu(menu.inert));
menu.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.inert) {
        setMenu(false);
        menuButton.focus();
    }
});
matchMedia("(max-width: 900px)").addEventListener("change", () => setMenu(false));
document.addEventListener("click", event => {
    if (!menu.inert && !menu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
    if (!menu.inert && !menu.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});
