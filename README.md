# 🌦️ Weather Web Application

## About

A responsive and user-friendly Weather Web Application that provides real-time weather information for cities around the world. Users can search for any city and instantly view its current weather conditions, temperature, humidity, and wind speed.

The application uses the OpenWeatherMap API to fetch live weather data and presents it through a clean, modern, and visually appealing interface.

## 🌐 Live Demo : https://resonant-paprenjak-fe6d14.netlify.app/

## 📸 Project Preview

<img width="958" height="527" alt="image" src="https://github.com/user-attachments/assets/66e50623-7e92-4724-aaa3-2c02c7641c3c" />


![Weather App Preview](assets/weather-app-preview.png)

## ✨ Features

- **Real-Time Weather Updates :** Fetches current weather information using the OpenWeatherMap API.
- **City Search :** Search for weather conditions in any supported city.
- **Temperature Display :** Shows the current temperature in Celsius.
- **Weather Conditions :** Displays weather descriptions such as Clouds, Clear, Rain, Haze, etc.
- **Humidity Information :** Displays the current humidity percentage.
- **Wind Speed :** Provides current wind speed information.
- **Current Date :** Automatically displays the current date.
- **Weather Icons :** Displays icons according to the current weather conditions.
- **Error Handling :** Displays an appropriate message when an invalid city is entered.
- **Responsive Design :** Provides a user-friendly interface across different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the application |
| CSS3 | Styling, layout, animations, and responsive design |
| JavaScript | Application logic and API integration |
| OpenWeatherMap API | Fetching real-time weather information |
| Font Awesome | Search, location, humidity, and wind icons |
| Google Fonts | Typography |
| Netlify | Website deployment |

## 📂 Project Structure

```text
Weather-App/
│
├── assets/
│   ├── weather/
│   │   ├── clouds.svg
│   │   ├── clear.svg
│   │   ├── rain.svg
│   │   ├── snow.svg
│   │   └── thunderstorm.svg
│   │
│   ├── message/
│   │   ├── search-city.png
│   │   └── not-found.png
│   │
│   └── bg.jpg
│
├── index.html
├── style.css
├── app.js
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the Repository**

```bash
git clone https://github.com/Coder-Dipan/Weather-Web-App.git
```

**2. Navigate to the Project Directory**

```bash
cd Weather-Web-App
```

**3. Get an API Key**

- Visit [OpenWeatherMap](https://openweathermap.org/api).
- Create an account.
- Generate your API key.

**4. Configure the API Key**

Open `app.js` and configure your API key:

```javascript
const apiKey = 'b48ec68e0de274b1cb7e1aff36fd41a2';
```

Replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key.

**5. Run the Application**

Open the project in VS Code and run `index.html` using the Live Server extension.

## 🌐 API Integration

This project uses the OpenWeatherMap Current Weather Data API.

**API Endpoint:**

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves the following weather information:

- City Name
- Temperature
- Weather Condition
- Humidity
- Wind Speed
- Weather Icon

Temperature is displayed in Celsius using the `units=metric` parameter.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing responsive web interfaces using HTML and CSS.
- Working with JavaScript DOM manipulation.
- Handling user input and search events.
- Fetching external data using the JavaScript Fetch API.
- Understanding asynchronous JavaScript using `async` and `await`.
- Working with REST APIs and JSON responses.
- Implementing error handling using `try...catch`.
- Deploying a frontend application using Netlify.

## 🔮 Future Improvements

- Implement a dynamic 5-day weather forecast.
- Add automatic location detection using Geolocation API.
- Support temperature conversion between Celsius and Fahrenheit.
- Add dynamic backgrounds based on weather conditions.
- Implement dark and light themes.
- Improve API key security using a backend proxy.

## 👨‍💻 Developer

**Dipan Mondal**

Computer Science & Engineering Student

GitHub: [Coder-Dipan](https://github.com/Coder-Dipan)

## ⭐ Support

If you find this project useful, consider giving this repository a ⭐ on GitHub!

---

**Made with using HTML, CSS and JavaScript.**
