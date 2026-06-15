import OpenWeatherAPI from "@/api/OpenWeatherAPI.ts";
import {useAppContext} from "@/hooks/useAppContext.ts";
import {APP_ACTIONS} from "@/context/App/app.constants.ts";
import type {ForecastWeatherData} from "@/context/App/app.types.ts";

const API_KEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY;
const API_URL = import.meta.env.VITE_OPEN_WEATHER_API_URL;
const openWeatherAPI = new OpenWeatherAPI(API_KEY, API_URL);

const useOpenWeather = () => {
  const { dispatch } = useAppContext();

  const fetchWeatherByCity = async (city: string) => {
    dispatch({ type: APP_ACTIONS.LOADING_OPEN_WEATHER });

    try {
      const response = await openWeatherAPI.getWeatherByCity(city.trim());
      dispatch({
        type: APP_ACTIONS.SET_WEATHER,
        payload: {
          city: response.name,
          temperature: response.main.temp,
          description: response.weather[0].description,
          icon: `https://openweathermap.org/img/wn/${response.weather[0].icon}@2x.png`,
          humidity: response.main.humidity,
          windSpeed: response.wind.speed,
          feelsLike: response.main.feels_like,
        }
      });
      dispatch({ type: APP_ACTIONS.ADD_CITY_TO_FAVOURITES, payload: city });
    } catch(error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      dispatch({ type: APP_ACTIONS.ERROR_OPEN_WEATHER, payload: message });
    }
  };

  const fetchForecastWeatherByCity = async (city: string) => {
    dispatch({ type: APP_ACTIONS.LOADING_FORECAST_WEATHER });

    try {
      const response = await openWeatherAPI.fetchForecastWeatherByCity(city.trim());

      console.debug('debug response:', response);
      const forecastData: ForecastWeatherData[] = response.list
        .slice(0, 5)
        .map(item => ({
          time: item.dt_txt,
          temperature: item.main.temp,
          description: item.weather[0].description,
          icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
          humidity: item.main.humidity,
          feelsLike: item.main.feels_like,
          windSpeed: item.wind.speed,
        }))
      dispatch({ type: APP_ACTIONS.SET_FORECAST_WEATHER, payload: forecastData });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      dispatch({ type: APP_ACTIONS.ERROR_FORECAST_WEATHER, payload: message });
    }
  }

  return {
    fetchWeatherByCity,
    fetchForecastWeatherByCity,
  }
};

export default useOpenWeather;
