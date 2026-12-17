let closeButton = document.querySelectorAll(".close");
closeButton.forEach(function(button) {
    button.addEventListener("click", function() {
        button.closest(".project, .sortby, .contact").style.display = "none";    
if (
    document.querySelector(".sortby").style.display === "none" &&
    document.querySelector(".contact").style.display === "none"
) {
    document.querySelector(".sidebar").style.display = "none";
}
let remaining = document.querySelectorAll(".project, .sortby, .contact");

if (Array.from(remaining).every(function(item) { return item.style.display === "none";
})) {
    document.querySelector(".emptymessage").style.display = "block"
;}
});
});

document.querySelector(".refresh").addEventListener("click", function() {
    location.reload();
});

let gallery = document.querySelector(".ceasegallery");
gallery.style.display = "none";
let thumbnail = document.querySelector("#ceasethumbnail");
thumbnail.addEventListener("click", function(){
    gallery.style.display = "block";
});

let galleryclose = document.querySelector(".ceasegallery .galleryclose");
galleryclose.addEventListener("click", function(){
    gallery.style.display = "none";
});

let photos = [
    "alotta scan.png",
    "Cease_Zine_Scan_1.png",
    "Cease_Zine_Scan_2.png",
    "Cease_Zine_Scan_3.png",
    "Cease_Zine_Scan_4.png",
    "Cease_Zine_Scan_5.png",
    "Cease_Zine_Scan_6.png",
    "Cease_Zine_Scan_7.png",
    "Cease_Zine_Scan_8.png",
    "Cease_Zine_Scan_9.png"
]

let currentPhoto = 0;

let next = document.querySelector(".ceasegallery .next");
let previous = document.querySelector(".ceasegallery  .previous")
let galleryIamge = document.querySelector(".ceasegallery img");

next.addEventListener("click", function() {
    currentPhoto = currentPhoto + 1;
    galleryIamge.src = photos[currentPhoto];
});

previous.addEventListener("click", function() {
    currentPhoto = currentPhoto - 1;
    galleryIamge.src = photos[currentPhoto];
});

let gallery500p = document.querySelector(".gallery500p");
let closegallery500p = document.querySelector(".gallery500p .galleryclose");

gallery500p.style.display = "none";

let thumbnail500p = document.querySelector("#thumbnail500p");

thumbnail500p.addEventListener("click", function() {
    gallery500p.style.display = "block";
});

closegallery500p.addEventListener("click", function() {
    gallery500p.style.display = "none";
});

let photos500p = [
    "500p protfolio site photo1.png",
    "500p protfolio site photo2.png",
    "500p protfolio site photo3.png",
    "500 p doc 8 copy.png",
    "500 p doc 10 copy.png",
    "500 p doc 11 copy.png",
    "500 p doc 13 copy.png",
    "500 p doc 15 copy.png",
    "500 p doc 16 copy.png",
    "500 p doc 17 copy.png",
    "shoeripping.gif"
];

let currentPhoto500p = 0;

let next500p = document.querySelector(".gallery500p .next");
let previous500p = document.querySelector(".gallery500p .previous");
let gallery500pIamge = document.querySelector(".gallery500p img");

next500p.addEventListener("click", function() {
    currentPhoto500p = currentPhoto500p + 1;
    gallery500pIamge.src = photos500p[currentPhoto500p];
});

previous500p.addEventListener("click", function() {
    currentPhoto500p = currentPhoto500p - 1;
    gallery500pIamge.src = photos500p[currentPhoto500p];
});



let gallerySixwords = document.querySelector(".gallerySixwords");
let closegallerySixwords = document.querySelector(".gallerySixwords .galleryclose");

gallerySixwords.style.display = "none";

let thumbnailSixwords = document.querySelector("#thumbnailSixwords");

thumbnailSixwords.addEventListener("click", function() {
    gallerySixwords.style.display = "block";
});

closegallerySixwords.addEventListener("click", function() {
    gallerySixwords.style.display = "none";
});

let photosSixwords = [
    "Sixwords_documentation.1 copy.png",
    "Sixwords_documentation.2 copy.png",
    "Sixwords_documentation.4 copy.png",
    "Sixwords_documentation.5 copy.png",
    "Sixwords_documentation.3 copy.png"
];

let currentPhotoSixwords = 0;

let nextSixwords = document.querySelector(".gallerySixwords .next");
let previousSixwords = document.querySelector(".gallerySixwords .previous");
let gallerySixwordImage = document.querySelector(".gallerySixwords img");

nextSixwords.addEventListener("click", function() {
    currentPhotoSixwords = currentPhotoSixwords + 1;
    gallerySixwordImage.src = photosSixwords[currentPhotoSixwords];
});

previousSixwords.addEventListener("click", function() {
    currentPhotoSixwords = currentPhotoSixwords - 1;
    gallerySixwordImage.src = photosSixwords[currentPhotoSixwords];
});



let galleryBootleg = document.querySelector(".galleryBootleg");
let closegalleryBootleg = document.querySelector(".galleryBootleg .galleryclose");

galleryBootleg.style.display = "none";

let thumbnailBootleg = document.querySelector("#thumbnailBootleg");

thumbnailBootleg.addEventListener("click", function() {
    galleryBootleg.style.display = "block";
});

closegalleryBootleg.addEventListener("click", function() {
    galleryBootleg.style.display = "none";
});

let photosSixwords = [
    "Sixwords_documentation.1 copy.png",
    "Sixwords_documentation.2 copy.png",
    "Sixwords_documentation.4 copy.png",
    "Sixwords_documentation.5 copy.png",
    "Sixwords_documentation.3 copy.png"
];

let currentPhotoSixwords = 0;

let nextSixwords = document.querySelector(".galleryBootleg .next");
let previousSixwords = document.querySelector(".galleryBootleg .previous");
let gallerySixwordImage = document.querySelector(".galleryBootleg img");

nextSixwords.addEventListener("click", function() {
    currentPhotoSixwords = currentPhotoSixwords + 1;
    gallerySixwordImage.src = photosSixwords[currentPhotoSixwords];
});

previousSixwords.addEventListener("click", function() {
    currentPhotoSixwords = currentPhotoSixwords - 1;
    gallerySixwordImage.src = photosSixwords[currentPhotoSixwords];
});