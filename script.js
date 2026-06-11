const API_KEY = "7821c94d3f6c72476f5c2bb0ea214501";


let currentUnit = "metric";

const weatherInfo =
document.getElementById("weatherInfo");

const loader =
document.getElementById("loader");

document
.getElementById("searchBtn")
.addEventListener("click", () => {

    const city =
    document.getElementById("cityInput").value;

    if(city){
        getWeatherByCity(city);
    }
});

document
.getElementById("locationBtn")
.addEventListener("click",
getCurrentLocation);

document
.getElementById("celsiusBtn")
.addEventListener("click",()=>{

    currentUnit="metric";
});

document
.getElementById("fahrenheitBtn")
.addEventListener("click",()=>{

    currentUnit="imperial";
});

function showLoader(){
    loader.classList.remove("hidden");
}

function hideLoader(){
    loader.classList.add("hidden");
}

async function fetchWeather(url){

    showLoader();

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        displayWeather(data);

    }catch(error){

        alert("Error fetching weather");
    }

    hideLoader();
}

function displayWeather(data){

    weatherInfo.classList.remove("hidden");

    document.getElementById("cityName")
    .innerText =
    `${data.name}, ${data.sys.country}`;

    document.getElementById("temp")
    .innerText =
    `${Math.round(data.main.temp)}°`;

    document.getElementById("description")
    .innerText =
    data.weather[0].description;

    document.getElementById("feelsLike")
    .innerText =
    `${Math.round(data.main.feels_like)}°`;

    document.getElementById("humidity")
    .innerText =
    `${data.main.humidity}%`;

    document.getElementById("wind")
    .innerText =
    `${data.wind.speed}`;

    document.getElementById("pressure")
    .innerText =
    `${data.main.pressure} hPa`;

    document.getElementById("visibility")
    .innerText =
    `${data.visibility/1000} km`;

    document.getElementById("sunrise")
    .innerText =
    new Date(
        data.sys.sunrise*1000
    ).toLocaleTimeString();

    document.getElementById("sunset")
    .innerText =
    new Date(
        data.sys.sunset*1000
    ).toLocaleTimeString();

    document.getElementById("weatherIcon")
    .src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function getWeatherByCity(city){

    saveSearch(city);

    fetchWeather(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${currentUnit}`
    );
}

function getCurrentLocation(){

    navigator.geolocation.getCurrentPosition(
    position=>{

        const lat =
        position.coords.latitude;

        const lon =
        position.coords.longitude;

        fetchWeather(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${currentUnit}`
        );
    });
}

function saveSearch(city){

    let searches =
    JSON.parse(
        localStorage.getItem("searches")
    ) || [];

    if(!searches.includes(city)){

        searches.unshift(city);

        searches =
        searches.slice(0,5);

        localStorage.setItem(
            "searches",
            JSON.stringify(searches)
        );
    }

    loadHistory();
}

function loadHistory(){

    const list =
    document.getElementById("historyList");

    list.innerHTML="";

    const searches =
    JSON.parse(
        localStorage.getItem("searches")
    ) || [];

    searches.forEach(city=>{

        const li =
        document.createElement("li");

        li.innerText=city;

        li.onclick=()=>{
            getWeatherByCity(city);
        };

        list.appendChild(li);
    });
}

window.onload=()=>{

    loadHistory();

    getCurrentLocation();
};