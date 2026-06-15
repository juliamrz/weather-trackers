import { createContext } from 'react';
import type { AppContextType, ForecastWeatherData } from "@/context/App/app.types.ts";

const favouritesCity = localStorage.getItem("favoriteCities");
console.debug('debug favoritesCityList:', favouritesCity);
export const initialState = {
  currentSearchCity: "",
  favouritesCity: favouritesCity ? JSON.parse(favouritesCity) : [],
  weather: {
    data: null,
    isLoading: false,
    isLoaded: false,
    isError: false,
    errorMessage: "",
  },
  forecastWeather: {
    data: [] as ForecastWeatherData[],
    isLoading: false,
    isLoaded: false,
    isError: false,
    errorMessage: "",
  },
}

export const AppContext = createContext<AppContextType>({
  state: initialState,
  dispatch: () => undefined,
})
