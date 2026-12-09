document.getElementById("map").style.display = "none";

function loadWeatherinfo(userlocation) {
    if (!userlocation) return;

    fetch("https://api.weatherapi.com/v1/current.json?key=826898a2aef743548dc92142261311&q=" + userlocation)
        .then(res => res.json())
        .then(data => {
            document.getElementById("lblFullWeather").innerHTML = `
                <div class="weather-top-row">
                    <img class="wIcone" src="https:${data.current.condition.icon}" alt="weather icon">
                    <div>
                        <h2 class="wTemp">${data.current.temp_c} °C</h2>
                        <p class="wType">${data.current.condition.text}</p>
                        <p class="Wlocation">${data.location.name}</p>
                    </div>
                </div>

                <div class="stats-grid">
                    <div class="stat-box">Humidity: <b>${data.current.humidity}%</b></div>
                    <div class="stat-box">Wind: <b>${data.current.wind_kph} km/h</b></div>
                    <div class="stat-box">UV: <b>${data.current.uv}</b></div>
                </div>
            `;

            document.getElementById("lblData").innerHTML = data.location.country;
            document.getElementById("lblDateTime").innerHTML = data.location.localtime;
        });

    document.getElementById("txtLocation").value = "";

}

function quickSearch() {
    loadWeatherinfo(city);
}

function btnSearch() {
    let userlocation = document.getElementById("txtLocation").value;
    loadWeatherinfo(userlocation);
}

// data.current.condition.icon

navigator.geolocation.getCurrentPosition((location) => {
    loadWeatherinfo(location.coords.latitude + "," + location.coords.longitude)


})

//leaflet
const map = L.map('map').setView([7.2083, 79.8358], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


function btnMap() {
    let map = document.getElementById("map");

    if (getComputedStyle(map).display === "none") {
        map.style.display = "block";
    } else {
        map.style.display = "none";
    }
}

let marker;

map.on("click", async function (e) {

    if (marker) {
        map.removeLayer(marker);
    }

    marker = L.marker(e.latlng).addTo(map);

    let lat = e.latlng.lat;
    let lng = e.latlng.lng;

    let response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
    );

    let data = await response.json();

    let locationName = data.address.city;

    loadWeatherinfo(lat + "," + lng);

    document.getElementById("txtLocation").value = locationName;

});