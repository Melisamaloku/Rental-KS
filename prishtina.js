document.addEventListener("DOMContentLoaded", () => {

    fetch('prishtina.json')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            const carList = document.getElementById("carList");
            data.cards.forEach(car => {
                const carCard = document.createElement("div");
                carCard.classList.add("car-card");

                carCard.addEventListener("click", () => {
                    localStorage.setItem(`car_${car.id}`, JSON.stringify(car));
                    window.location.href = `singlePrishtina.html?id=${car.id}`;
                });

                const heartContainer = document.createElement("div");
                heartContainer.classList.add("heart-container");

                const blackHImg = document.createElement("img");
                blackHImg.src = car.blackH;
                blackHImg.alt = "Black Heart";
                blackHImg.classList.add("heart-img");

                const redHImg = document.createElement("img");
                redHImg.src = car.redH;
                redHImg.alt = "Red Heart";
                redHImg.classList.add("heart-img");
                redHImg.style.display = "none";

                blackHImg.addEventListener("click", (event) => {
                    event.stopPropagation();
                    blackHImg.style.display = "none";
                    redHImg.style.display = "block";
                    localStorage.setItem(`car_${car.id}_favorite`, "true");
                });
                redHImg.addEventListener("click", (event) => {
                    event.stopPropagation();
                    redHImg.style.display = "none";
                    blackHImg.style.display = "block";
                    localStorage.removeItem(`car_${car.id}_favorite`);
                });

                heartContainer.appendChild(blackHImg);
                heartContainer.appendChild(redHImg);

                carCard.innerHTML = `
                    <img src="${car.img}" alt="${car.name}" />
                    <h2>${car.name}</h2>
                    <p class="summary">${car.Summary}</p>
                    <p class="price">${car.price}</p>
                `;

                carCard.appendChild(heartContainer);
                carList.appendChild(carCard);
            });
        })
        .catch(error => console.error('Fetch error:', error));

    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');
    if (carId) {
        const carData = JSON.parse(localStorage.getItem(`car_${carId}`));
        const carDetailsDiv = document.getElementById('carDetails');
        if (carData && carDetailsDiv) {
            carDetailsDiv.innerHTML = `
                <h1>${carData.name}</h1>
                <img src="${carData.img}" alt="${carData.name}" />
                <p class="summary">${carData.Summary}</p>
                <p class="price">${carData.price}</p>
            `;
        } else if (carDetailsDiv) {
            carDetailsDiv.innerHTML = `<p>Car not found.</p>`;
        }
    }
});
