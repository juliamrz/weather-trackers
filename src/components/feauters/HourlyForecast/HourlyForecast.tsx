import {useAppContext} from "@/hooks/useAppContext.ts";
import Card from "@/components/ui/Card/Card.tsx";
import HourlyForecastCard from "@/components/feauters/HourlyForecast/HourlyForecastCard/HourlyForecastCard.tsx";
import styles from  './HourlyForecast.module.css';

const HourlyForecast = () => {
  const { state } = useAppContext();

  if (!state.weather.data) {
    return null;
  }

  return (
    <Card
      title="Hourly Forecast"
      children={
        <div className={styles.HourlyForecast}>
          {state.forecastWeather.data.map(item => (
            <HourlyForecastCard
              key={item.time}
              time={item.time}
              temperature={item.temperature}
              description={item.description}
              img={item.icon}
              humidity={item.humidity}
              windSpeed={item.windSpeed}
            />
          ))}
        </div>
      }
    />
  )
};

export default HourlyForecast;
