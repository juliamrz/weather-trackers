import {useAppContext} from "@/hooks/useAppContext.ts";
import FavoritesCityCard from "@/components/feauters/FavoritesCity/FavoritesCityCard/FavoritesCityCard.tsx";
import styles from './FavoritesCity.module.css';

const FavoritesCity = () => {
  const { state } = useAppContext();

  return (
    <div className={styles.FavoritesCity}>
      <p>Favorites city: </p>
      <div className={styles.FavoritesCity__list}>
        {state.favouritesCity.length ? state.favouritesCity.map(city => (
          <FavoritesCityCard key={city} city={city} />
        )) : <p className={styles.FavoritesCity__emptyList}>
          No favorite cities yet. Add a city from search.
        </p>}
      </div>
    </div>
  )
};

export default FavoritesCity;
