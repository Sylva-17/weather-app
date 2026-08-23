    const cityInput = document.querySelector(".city-input");
    const API_KEY = "f921fa2435f1cbfc6ffaf0948bebd709";
    const countryText = document.querySelector(".country-txt");
    const currentDate = document.querySelector(".current-date-txt");
    const searchButton = document.querySelector(".search-button");
    const humidityValue = document.querySelector(".humidity-value-txt");
    const windSpeed = document.querySelector(".wind-value-txt");
    const temperature = document.querySelector(".temp-text");
    const desc = document.querySelector(".description");

    const imgInfo = document.querySelector(".weather-summary-info");
    const weatherInfo = document.querySelector(".weather-info");
    const sectionMssg = document.querySelector(".section-message");
    const sectionNotFound = document.querySelector(".section-not-found");
const tabIcons ={
    Clear: "clear.svg",
    Clouds: "clouds.svg",
    Rain: "rain.svg",
    Thunderstorm: "thunderstorm.svg",
    Snow: "snow.svg",
    Mist: "mist.svg"
}

async function getCurrentWeather(city){
    const url =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`

    const response = await fetch(url);
    if(!response.ok){
        throw new Error("la ville n'existe pas"); 
        sectionMssg.style.display = "none";

    }

    return await response.json(); // await jouté car ca prend du temp pour trans les donnees

}

//async : se met devant une fonction, et dit "cette fonction contient des opérations qui prennent du temps"
//await : se met devant fetch(url), et dit "attends que la réponse arrive avant de continuer"


/*
donc le fetch est une fonction qui renvoie une requte a l'url 
et retourne des donnees brutes qu'on 
va transfromer en donnees utilisable avec .json
 */


async function searchCity(){
    try{
        const data  = await getCurrentWeather(cityInput.value);
        const dataF = await getForecast(cityInput.value);
     
        updateUI(data);
        updateFC(dataF);
        sectionNotFound.style.display = "none";
        sectionMssg.style.display = "none";
        weatherInfo.style.display = "block";

    }catch (error){
        sectionMssg.style.display = "none";   
        weatherInfo.style.display = "none";   
        sectionNotFound.style.display = "block";
    }
}

searchButton.addEventListener("click",searchCity);


function updateUI(data){
    countryText.textContent= data.name;
    humidityValue.textContent = data.main.humidity;
    windSpeed.textContent = data.wind.speed;
    temperature.textContent = data.main.temp;
    desc.textContent = data.weather[0].description; 
    imgInfo.src = `.weather/${tabIcons[data.weather[0].main]}`;
}


async function getForecast(city){
    const urlF =  `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=fr`
    const responseF =await fetch(urlF);
    if(!responseF.ok){
        throw new error("Pas de prevision");
    }
    return responseF.json();
}

function updateFC(){

}
