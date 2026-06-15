import WeatherSearchForm from "@/components/feauters/WeatherSearchForm/WeatherSearchForm.tsx";
import FavoritesCity from "@/components/feauters/FavoritesCity/FavoritesCity.tsx";
import CurrentCityWeather from "@/components/feauters/CurrentCityWeather/CurrentCityWeather.tsx";
import HourlyForecast from "@/components/feauters/HourlyForecast/HourlyForecast.tsx";
import styles from './App.module.css';

function App() {
  return (
    <section className={styles.App}>
      <div className={styles.App__header}>
        <WeatherSearchForm />
        <FavoritesCity />
      </div>
      <CurrentCityWeather />
      <HourlyForecast />
    </section>
  )
}

export default App;
