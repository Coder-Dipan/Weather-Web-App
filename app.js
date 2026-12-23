// HTML Elements

const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');

const weatherInfoSection = document.querySelector('.weather-info');
const notFoundSection = document.querySelector('.not-found');
const searchCitySection = document.querySelector('.search-city');

const countryTxt = document.querySelector('.country-txt');
const tempTxt = document.querySelector('.temp-txt');
const conditionTxt = document.querySelector('.condition-txt');

const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');

const weatherSummaryImg = document.querySelector('.weather-summary-img');
const currentDateTxt = document.querySelector('.current-date-txt');


// API KEY

const apiKey = 'b48ec68e0de274b1cb7e1aff36fd41a2';


// Search Button Click Event

searchBtn.addEventListener('click', () => {

    if (cityInput.value.trim() !== '') {

        updateWeatherInfo(cityInput.value.trim());

        cityInput.value = '';

        cityInput.blur();

    }

});


// Enter Key Press Event

cityInput.addEventListener('keydown', (event) => {

    if (event.key === 'Enter' && cityInput.value.trim() !== '') {

        updateWeatherInfo(cityInput.value.trim());

        cityInput.value = '';

        cityInput.blur();

    }

});


// Fetch Data From API

async function getFetchData(endPoint, city) {

    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);

    const data = await response.json();

    return data;

}


// Update Weather Information

async function updateWeatherInfo(city) {

    try {

        const weatherData = await getFetchData('weather', city);


        // Check City Availability

        if (weatherData.cod !== 200) {

            showDisplaySection(notFoundSection);

            return;

        }


        console.log(weatherData);


        // Extract Weather Data

        const {
            name: country,
            main: { temp, humidity },
            weather: [{ main, icon }],
            wind: { speed }

        } = weatherData;


        // Update HTML Elements

        countryTxt.textContent = country;

        tempTxt.textContent = Math.round(temp) + ' °C';

        conditionTxt.textContent = main;

        humidityValueTxt.textContent = humidity + '%';

        windValueTxt.textContent = speed + ' M/s';


        // Update Weather Image

        weatherSummaryImg.src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;


        // Update Current Date

        currentDateTxt.textContent = new Date().toLocaleDateString('en-US', {

            weekday: 'short',
            day: '2-digit',
            month: 'short'

        });


        // Display Weather Information

        showDisplaySection(weatherInfoSection);

    }

    catch (error) {

        console.log('Error:', error);

        showDisplaySection(notFoundSection);

    }

}


// Display Required Section

function showDisplaySection(section) {

    [weatherInfoSection, searchCitySection, notFoundSection]

        .forEach(item => {

            item.style.display = 'none';

        });


    section.style.display = 'flex';

}