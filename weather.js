let checkCity=()=>
{
    let citybox = document.getElementById("city");
    let city = citybox.value;

    if(city === ""){
        alert("City cannot be empty");
        return;
    }
    fetchWeather(city);
}

let fetchWeather= async(city)=>
{
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6ed570ac911dad2a255e2965a53ced74&units=metric`);
    let data = await response.json();

    if(!response.ok){
        alert("City not found");
    }

    showWeather(data);
}

let showWeather=(data)=>
{
    let { name , sys , main , weather , wind }=data;
    let weatherbox = document.getElementById("weather");
    changeBackground(weather[0].main);

      weatherbox.innerHTML = `<h2>Weather in ${name}, ${sys.country}</h2>
            <p>Temperature: ${main.temp}°C</p>
            <p>Weather: ${weather[0].description}</p>
            <p>Humidity: ${main.humidity}%</p>
            <p>Wind Speed: ${wind.speed} m/s</p>
            <img src="https://openweathermap.org/img/wn/${weather[0].icon}.png" class="weather-icon" alt="Weather Icon">`;
}
    
function changeBackground(weatherType) {

    document.body.className = "";
    const animationLayer = document.getElementById("weather-animation");
    animationLayer.innerHTML = ""; // clear old animations

    weatherType = weatherType.toLowerCase();

    // 🌧 RAIN
    if (weatherType.includes("rain")) {

        document.body.classList.add("rain");

        for (let i = 0; i < 100; i++) {
            let drop = document.createElement("div");
            drop.classList.add("raindrop");
            drop.style.left = Math.random() * 100 + "vw";
            drop.style.animationDuration = (Math.random() * 1 + 0.5) + "s";
            animationLayer.appendChild(drop);
        }
    }

    // ☀ CLEAR / SUNNY
    else if (weatherType.includes("clear")) {

        document.body.classList.add("clear");

        let sun = document.createElement("div");
        sun.classList.add("sun");
        animationLayer.appendChild(sun);
    }

    // ☁ CLOUDY
    else if (weatherType.includes("cloud")) {

        document.body.classList.add("clouds-bg");

        for (let i = 0; i < 5; i++) {
            let cloud = document.createElement("div");
            cloud.classList.add("cloud");
            cloud.style.top = Math.random() * 60 + "vh";
            cloud.style.animationDuration = (Math.random() * 20 + 20) + "s";
            animationLayer.appendChild(cloud);
        }
    }

    else {
        document.body.classList.add("mist");
    }
}