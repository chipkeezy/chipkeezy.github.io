/*=========================================
MUSEUM GALLERY
=========================================*/

const gallery = document.getElementById("gallery-grid");
const viewer = document.getElementById("viewer");

function createGallery() {

    const template = document.getElementById("art-card-template");
    const cards = artworks.map((art, index) => {
        const card = template.content.firstElementChild.cloneNode(true);
        const image = card.querySelector("img");
        image.src = art.image;
        image.alt = art.title;
        card.querySelector("h3").textContent = art.title;
        card.querySelector("p").textContent = art.medium;
        card.querySelector(".art-size").textContent = art.dimensions;
        card.querySelector(".art-year").textContent = art.year;
        card.querySelector(".art-status").textContent = art.status;
        const button = card.querySelector("button");
        button.setAttribute("aria-label", "View artwork: " + art.title);
        button.addEventListener("click", () => openArtwork(index));
        return card;
    });
    gallery.replaceChildren(...cards);
}
/*=========================================
OPEN ARTWORK
=========================================*/

function openArtwork(index){

    const art = artworks[index];

    viewer.showModal();
    viewer.querySelector(".viewer-window").scrollTop = 0;

    document.body.style.overflow = "hidden";

    document.getElementById("viewerImg").src = art.image;
    document.getElementById("viewerImg").alt = art.title;
    document.getElementById("viewerTitle").textContent = art.title;
    document.getElementById("viewerStory").textContent = art.story || "";
    document.getElementById("viewerStory").hidden = !art.story;
    document.getElementById("viewerMedium").textContent = art.medium;
    document.getElementById("viewerSize").textContent = art.dimensions;
    document.getElementById("viewerYear").textContent = art.year;
    document.getElementById("viewerPrice").textContent = art.price;
    document.getElementById("viewerStatus").textContent = art.status;

    setArtworkLink(document.getElementById("viewerWhatsapp"), art);
}

function setArtworkLink(link, art) {
    const status = art.status.toLowerCase();
    let label = "Enquire About This Artwork";
    let message = `I would like to enquire about "${art.title}".`;
    if (status === "available") {
        label = "Acquire This Original";
        message = `I am interested in acquiring "${art.title}". Is it still available?`;
    } else if (status === "sold") {
        label = "Request a Similar Commission";
        message = `I would like to commission a work inspired by "${art.title}".`;
    }
    link.textContent = label;
    link.href = "https://wa.me/255692973059?text=" + encodeURIComponent("Hello McDonald Simon, " + message);
}

/*=========================================
CLOSE VIEWER
=========================================*/

viewer.querySelector(".close-viewer").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
});
viewer.addEventListener("close", () => {
    document.body.style.overflow = "";
});

createGallery();
