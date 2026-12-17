let closeButton = document.querySelectorAll(".close, .surpriseclose");
closeButton.forEach(function(button) {
    button.addEventListener("click", function() {
        button.closest(".project, .sortby, .contact, .surprisebox").style.display = "none";    
if (
    document.querySelector(".sortby").style.display === "none" &&
    document.querySelector(".contact").style.display === "none"
) {
    document.querySelector(".sidebar").style.display = "none";
}
let remaining = document.querySelectorAll(".project, .sortby, .contact, .surprisebox");

if (Array.from(remaining).every(function(item) { return item.style.display === "none";
})) {
    document.querySelector(".emptymessage").style.display = "block"
;}
});
});

document.querySelector(".refresh").addEventListener("click", function() {
    location.reload();
});

let container = document.querySelector(".projectscontainer");
let projects = Array.from(container.querySelectorAll(".project"));

function sortProjects(order) {
    let sorted = [...projects];

    if (order === 'az') {
        sorted.sort((a,b) =>
            a.querySelector(".title").textContent.localeCompare(
                b.querySelector(".title").textContent
            )
        );
}

if (order === "za") {
    sorted.sort((a, b) =>
        b.querySelector(".title").textContent.localeCompare(
            a.querySelector(".title").textContent
        )
    );
}

if (order === "newest") {
    sorted.sort((a, b) =>
        new Date(b.querySelector(".date").dataset.date) -
        new Date(a.querySelector(".date").dataset.date)
    );
}

if (order === "oldest") {
    sorted.sort((a, b) =>
        new Date(a.querySelector(".date").dataset.date) -
        new Date(b.querySelector(".date").dataset.date)
    );
}

sorted.forEach(function(project) {
    container.appendChild(project);
});
}

document.querySelectorAll(".sortby a").forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        sortProjects(link.id);
    });
});

let scrolltoggle = document.querySelector("#scrolltoggle");

scrolltoggle.addEventListener("change", function() {
    if (scrolltoggle.checked) {
        container.style.overflowY = "auto";
    } else {
        container.scrollTop = 0;
        container.style.overflowY = "hidden";
    }
});

document.querySelector(".surpriseclose").addEventListener("click", function() {
    document.querySelector(".surprisebox").style.display = "none";
});


let surprise = document.querySelector("#surprise");

surprise.addEventListener("click", function() {
    let galleries = document.querySelectorAll(".gallery");
    let random = Math.floor(Math.random() * galleries.length);

    galleries.forEach(function(gallery) {
        gallery.style.display = "none";
    });

    galleries[random].style.display = "block";
});

let sorttoggle = document.querySelector("#sorttoggle");
let sortoptions = document.querySelector(".sortoptions");

sorttoggle.addEventListener("click", function() {
    sortoptions.classList.toggle("open");
});

document.querySelector(".mobileclose").addEventListener("click", function() {
    document.querySelector(".sidebar").style.display = "none";
});

let abouttoggle = document.querySelector("#abouttoggle");
let aboutpopup = document.querySelector(".aboutpopup");
let aboutclose = document.querySelector(".aboutclose");

abouttoggle.addEventListener("click", function() {
    aboutpopup.style.display = "block";
});

aboutclose.addEventListener("click", function() {
    aboutpopup.style.display = "none";
});

document.addEventListener("click", function(event) {
    let popup = document.querySelector(".aboutpopup");

    if (getComputedStyle(popup).display !== "none" &&
        !popup.contains(event.target) &&
        !event.target.closest("#abouttoggle")) {
        popup.style.display = "none";
    }
});

// GALLERY:
function setupGallery(galleryClass, thumbnailId, photos) {
    let gallery = document.querySelector(galleryClass);
    let thumbnail = document.querySelector(thumbnailId);

    if (!gallery || !thumbnail) return;

    let close = gallery.querySelector(".galleryclose");
    let next = gallery.querySelector(".next");
    let previous = gallery.querySelector(".previous");
    let image = gallery.querySelector("img");

    let currentPhoto = 0;

    gallery.style.display = "none";

    thumbnail.addEventListener("click", function() {
    gallery.style.display = "block";
});

close.addEventListener("click", function() {
    gallery.style.display = "none";
});

document.addEventListener("click", function(e) {
    if (!gallery.contains(e.target) && !thumbnail.contains(e.target) && !surprise.contains(e.target)) {
        gallery.style.display = "none";
    }
});

    next.addEventListener("click", function() {
        if (currentPhoto < photos.length -1) {
            currentPhoto = currentPhoto + 1;
            image.src = photos[currentPhoto];
        }
    });

    previous.addEventListener("click", function() {
        if (currentPhoto > 0) {
            currentPhoto = currentPhoto -1;
            image.src = photos[currentPhoto];
        }
    });
}

setupGallery(".ceasegallery", "#ceasethumbnail", [
    "alotta scan.jpg",
    "Cease_Zine_Scan_1.jpg",
    "Cease_Zine_Scan_2.jpg",
    "Cease_Zine_Scan_3.jpg",
    "Cease_Zine_Scan_4.jpg",
    "Cease_Zine_Scan_5.jpg",
    "Cease_Zine_Scan_6.jpg",
    "Cease_Zine_Scan_7.jpg",
    "Cease_Zine_Scan_8.jpg",
    "Cease_Zine_Scan_9.jpg"
]);

setupGallery(".gallery500p", "#thumbnail500p", [
    "500p protfolio site photo1.jpg",
    "500p protfolio site photo2.jpg",
    "500p protfolio site photo3.jpg",
    "500 p doc 8 copy.jpg",
    "500 p doc 10 copy.jpg",
    "500 p doc 11 copy.jpg",
    "500 p doc 13 copy.jpg",
    "500 p doc 15 copy.jpg",
    "500 p doc 16 copy.jpg",
    "500 p doc 17 copy.jpg",
    "shoeripping.gif"
]);

setupGallery(".gallerySixwords", "#thumbnailSixwords", [
    "Sixwords_documentation.1 copy.jpg",
    "Sixwords_documentation.2 copy.jpg",
    "Sixwords_documentation.4 copy.jpg",
    "Sixwords_documentation.5 copy.jpg",
    "Sixwords_documentation.3 copy.jpg"
]);

setupGallery(".galleryBootleg", "#thumbnailBootleg", [
    "bootleg collection poster copy.jpg",
    "bootleg collection poster2 copy.jpg"
]);

setupGallery(".galleryMarkmaking", "#thumbnailMarkmaking", [
    "mark making doc 1.jpg",
    "mark making doc 2 copy.jpg",
    "mark making doc 3 copy.jpg",
    "mark making doc 4 copy.jpg",
    "mark making doc 5 copy.jpg"
]);

setupGallery(".galleryMaybe", "#thumbnailMaybe", [
    "Small_scan1 copy.jpg",
    "Small_Scan2 copy.jpg",
    "Small_Scan3 copy.jpg",
    "Small_scan4 copy.jpg",
    "Small_scan5 copy.jpg",
    "Small_scan6 copy.jpg",
    "Small_scan7 copy.jpg",
    "Small_scan8] copy.jpg",
    "Small_scan9 copy.jpg", 
    "Small_scan10 copy.jpg"
]);

setupGallery(".galleryBlindMe", "#thumbnailBlindMe", [
    "Publication_Scan1 copy.jpg",
    "Publication_Scan2 copy.jpg",
    "Publication_Scan3 copy.jpg",
    "Publication_Scan4 copy.jpg",
    "Publication_Scan5 copy.jpg",
    "Publication_Scan6 copy.jpg",
    "Publication_Scan7 copy.jpg",
    "Publication_Scan8 copy.jpg"
]);

setupGallery(".galleryMarketplace", "#thumbnailMarketplace", [
    "markerplace logo finished-01 copy.png",
    "Marketplace bussines card documentation copy.jpg",
    "Marketplace shirt documentation back copy.jpg"
])

setupGallery(".gallerySagmeister", "#thumbnailSagmeister", [
    "Sagmeister Creative Process copy.jpg",
])