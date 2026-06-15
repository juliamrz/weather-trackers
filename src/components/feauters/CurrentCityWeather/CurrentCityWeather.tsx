import {useEffect} from "react";
import {useAppContext} from "@/hooks/useAppContext.ts";
import useOpenWeather from "@/hooks/useOpenWeather.ts";
import { formatTemperature } from "@/utils/formatTemperature.ts";
import Card from "@/components/ui/Card/Card.tsx";
import styles from './CurrentCityWeather.module.css';

const CurrentCityWeather = () => {
  const {state} = useAppContext();
  console.debug('debug state???:', state);
  const { fetchForecastWeatherByCity } = useOpenWeather();

  useEffect(() => {
    if (state.weather.data?.city) {
      fetchForecastWeatherByCity(state.weather.data.city);
    }
  }, [state.weather.data?.city])

  if (!state.weather.data) {
    return null;
  }

  return (
    <Card
      title="Current Weather"
      children={
        <>
          <h2>{state.weather.data.city}</h2>
          <div className={styles.CurrentCityWeather__temperature}>
            <p>{formatTemperature(state.weather.data.temperature)}°C</p>
            <div className={styles.CurrentCityWeather__image}>
              <img src={state.weather.data.icon} alt="Weather icon" />
            </div>
          </div>
          <p className={styles.CurrentCityWeather__description}>{state.weather.data.description}</p>
          <div className={styles.CurrentCityWeather__info}>
            <p>Feels like: <span>{formatTemperature(state.weather.data.feelsLike)}°C</span></p>
            <p>Humidity: <span>{state.weather.data.humidity}%</span></p>
            <p>Wind speed: <span>{state.weather.data.windSpeed} m/s</span></p>
          </div>
        </>
      }
    />
  )
}

export default CurrentCityWeather;
