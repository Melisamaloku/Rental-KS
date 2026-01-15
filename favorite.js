document.addEventListener("DOMContentLoaded", () => {
    const favoriteList = document.getElementById("favoriteList");

    const favoriteCars = Object.keys(localStorage).filter(key => key.startsWith("car_"));

    if (favoriteCars.length === 0) {
        favoriteList.classList.add('no-favorites');
        favoriteList.innerHTML = '<p class="noCar">No favorite cars saved.</p>';
    } else {
        favoriteCars.forEach(key => {
            const carData = JSON.parse(localStorage.getItem(key));
            const carCard = document.createElement("div");
            carCard.classList.add("car-card");

            carCard.innerHTML = `
                <img src="${carData.img}" alt="${carData.name}" />
                <h2>${carData.name}</h2>
                <p>${carData.Summary}</p>
                <p class="price">${carData.price}</p>
            `;

            favoriteList.appendChild(carCard);
        });
    }
});