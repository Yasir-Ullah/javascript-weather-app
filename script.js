const apiKey = "b2e7001f469bd55a112b4e5e49c1b665";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const apiUrl =
        `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;

    const response = await fetch(apiUrl);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    const data = await response.json();

    // console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h ";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "imges/cloudes.png";
        weatherIcon.style.width = "100px";
    } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "imges/clear1.png";
        // weatherIcon.style.borderRadius = '50%'
        weatherIcon.style.width = '40%'
    } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "imges/rain.png";
    }

    document.querySelector(".weather").style.display = "block";
}

searchButton.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

