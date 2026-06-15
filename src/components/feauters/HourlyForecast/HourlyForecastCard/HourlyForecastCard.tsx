import {type FC} from "react";
import Card from "@/components/ui/Card/Card.tsx";
import {formatTemperature} from "@/utils/formatTemperature.ts";
import { WiHumidity, WiStrongWind } from 'react-icons/wi';
import styles from './HourlyForecastCard.module.css';

interface HourlyForecastCardProps {
  time: string;
  temperature: number;
  description: string;
  img: string;
  humidity: number;
  windSpeed: number;
}

const HourlyForecastCard: FC<HourlyForecastCardProps> = (props) => {
  const {
    time,
    temperature,
    description,
    img,
    humidity,
    windSpeed,
  } = props;
  console.debug('debug img:', img);
  const date = new Date(time.replace(" ", "T"));
  const hours = `${date.getHours().toString().padStart(2, "0")}:00`;

  return (
    <Card className={styles.HourlyForecastCard}>
      <p className={styles.HourlyForecastCard__hours}>{hours}</p>
      <div>
        <img src={img} alt={description} />
      </div>
      <p className={styles.HourlyForecastCard__temp}>{formatTemperature(temperature)}°C</p>
      <p className={styles.HourlyForecastCard__desc}>{description}</p>
      <p className={styles.HourlyForecastCard__humidity}><WiHumidity /> {humidity} %</p>
      <p className={styles.HourlyForecastCard__windSpeed}><WiStrongWind /> {windSpeed} m/s</p>
    </Card>
  )
};

export default HourlyForecastCard;
