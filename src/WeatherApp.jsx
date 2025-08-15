import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState, useEffect } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState([]);

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo); // newInfo is now an array
  };

  useEffect(() => {
    const fetchDefaultWeather = async () => {
      const API_URL = "https://api.openweathermap.org/data/2.5/forecast";
      const API_KEY = "e9b4a5b3db49c66ec0e5a11a30ba7a12";
      try {
        let response = await fetch(`${API_URL}?q=Lucknow&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        if (jsonResponse.cod !== "200") throw new Error("City not found");

        // Get first 8 entries for next 24 hours
        let forecastData = jsonResponse.list.slice(0, 8).map(item => ({
          time: item.dt_txt,
          city: jsonResponse.city.name,
          temp: item.main.temp,
          tempMin: item.main.temp_min,
          tempMax: item.main.temp_max,
          humidity: item.main.humidity,
          feelsLike: item.main.feels_like,
          weather: item.weather[0].description
        }));
        setWeatherInfo(forecastData);
      } catch (error) {
        console.error("Error fetching default weather:", error);
      }
    };

    fetchDefaultWeather();
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        backgroundImage: "url('/rodion-kutsaiev-PEm_sLmJT-w-unsplash.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        height: "100%",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        overflow: "auto"
      }}
    >
      <h2>Weather APP by Delta</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox infoList={weatherInfo} />
    </div>
  );
}
