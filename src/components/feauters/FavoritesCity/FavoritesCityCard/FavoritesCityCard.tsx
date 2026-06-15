import type { FC } from 'react';
import styles from "./FavoritesCityCard.module.css";
import {APP_ACTIONS} from "@/context/App/app.constants.ts";
import useOpenWeather from "@/hooks/useOpenWeather.ts";
import {useAppContext} from "@/hooks/useAppContext.ts";

interface FavoritesCityCardProps {
  city: string;
}

const FavoritesCityCard: FC<FavoritesCityCardProps> = (props) => {
  const {
    city,
  } = props;

  const { dispatch } = useAppContext();
  const { fetchWeatherByCity } = useOpenWeather();

  const setActiveCity = (city: string) => {
    dispatch({ type: APP_ACTIONS.SET_CURRENT_SEARCH_CITY, payload: city })
  }

  const onFavoriteCityClickHandler = (city: string) => {
    fetchWeatherByCity(city);
    setActiveCity(city);
  }

  const onRemoveButtonClickHandler = (city: string) => {
    dispatch({ type: APP_ACTIONS.REMOVE_CITY_FROM_FAVOURITES, payload: city });
  }

  return (
    <div
      key={city}
      className={styles.FavoritesCityCard}
      onClick={() => onFavoriteCityClickHandler(city)}
    >
      <span>{city}</span>
      <button
        onClick={(event) => {
          event.stopPropagation();
          onRemoveButtonClickHandler(city)
        }}
        className={styles.FavoritesCityCard__removeBtn}
      >
        X
      </button>
    </div>
  )
};

export default FavoritesCityCard;
