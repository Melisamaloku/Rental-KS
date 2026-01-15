document.addEventListener("DOMContentLoaded", () => {
    fetch('orange.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            const carList = document.getElementById("carList");
            data.cards.forEach(car => {
                const carCard = document.createElement("div");
                carCard.classList.add("car-card");

                carCard.addEventListener("click", () => {
                    localStorage.setItem(`car_${car.id}`, JSON.stringify(car)); // Store car data
                    window.location.href = `singleOrange.html?id=${car.id}`;
                });
                

                const heartContainer = document.createElement("div");
                heartContainer.classList.add("heart-container");

                const blackHImg = document.createElement("img");
                blackHImg.src = car.blackH;
                blackHImg.alt = "Black Variant";
                blackHImg.classList.add("heart-img");

                const redHImg = document.createElement("img");
                redHImg.src = car.redH;
                redHImg.alt = "Red Variant";
                redHImg.classList.add("heart-img");
                redHImg.style.display = "none";

                blackHImg.addEventListener("click", (event) => {
                    event.stopPropagation();
                    localStorage.setItem(`car_${car.id}`, JSON.stringify(car));
                    blackHImg.style.display = "none";
                    redHImg.style.display = "block";
                });
                
                redHImg.addEventListener("click", (event) => {
                    event.stopPropagation();
                    localStorage.removeItem(`car_${car.id}`);
                    redHImg.style.display = "none";
                    blackHImg.style.display = "block";
                });

                heartContainer.appendChild(blackHImg);
                heartContainer.appendChild(redHImg);

                carCard.innerHTML = `
                    <img src="${car.img}" alt="${car.name}" />
                    <h2>${car.name}</h2>
                    <p>${car.Summary}</p>
                    <p class="price">${car.price}</p>
                `;

                carCard.appendChild(heartContainer);
                carList.appendChild(carCard);
            });
        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
});

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');

    console.log(`Fetching car data for ID: ${carId}`);

    if (carId) {
        const carData = JSON.parse(localStorage.getItem(`car_${carId}`));
        console.log(`Retrieved car data:`, carData);
        const carDetailsDiv = document.getElementById('carDetails');

        if (carData) {
            carDetailsDiv.innerHTML = `
                <h1>${carData.name}</h1>
                <img src="${carData.img}" alt="${carData.name}" />
                <p>${carData.Summary}</p>
                <p class="price">${carData.price}</p>
            `;
        } else {
            carDetailsDiv.innerHTML = `<p>Car not found.</p>`;
        }
    }
});