const apiKey = "904c4c81eb9ab0501bb7ee926dd9f333";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherInfo = document.getElementById("weatherInfo");

const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const error = document.getElementById("error");

async function getWeather() {

    const cityName = cityInput.value.trim();

    if(cityName === ""){
        error.textContent = "Please enter a city name.";
        return;
    }

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        city.textContent = data.name;
        temperature.textContent = `${data.main.temp}\u00B0C`;
        description.textContent = data.weather[0].description;

        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed} m/s`;

        weatherIcon.src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherInfo.classList.remove("hidden");
        error.textContent = "";

    }
    catch(err){

        weatherInfo.classList.add("hidden");
        error.textContent = err.message;
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", (e)=>{
    if(e.key === "Enter"){
        getWeather();
    }
});
