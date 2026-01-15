document.getElementById('btn').addEventListener('click', function() {
    document.getElementById('container2').scrollIntoView({
        behavior: 'smooth'
    });
});

const images = [
    {src: "offert.webp", alt: "First Car Model - Offer of the Month"},
    {src: "offert3.jpg", alt: "Third Car Model - Offer of the Month"},
    {src: "offert4.webp", alt: "Fourth Car Model - Offer of the Month"}
];

let currentIndex = 0;

const sliderImage = document.getElementById('slider-image');
const priceElement = document.querySelector('.number');

function updateSlider(index) {
    sliderImage.src = images[index].src;
    sliderImage.alt = images[index].alt;
}

document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateSlider(currentIndex);
});

document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateSlider(currentIndex);
});

updateSlider(currentIndex);

document.getElementById('burger').addEventListener('click', function() {
    const navMenu = document.querySelector('nav ul');
    navMenu.classList.toggle('show');
});
