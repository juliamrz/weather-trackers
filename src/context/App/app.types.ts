import type { Dispatch } from "react";
import {APP_ACTIONS} from "@/context/App/app.constants.ts";

export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

export interface ForecastWeatherData {
  time: string,
  temperature: number,
  description: string,
  icon: string,
  humidity: number;
  feelsLike: number,
  windSpeed: number,
}

export interface AsyncState<T> {
  data: T;
  isLoading: boolean;
  isLoaded: boolean;
  isError: boolean;
  errorMessage: string;
}

export interface AppState {
  currentSearchCity: string;
  favouritesCity: string[];
  weather: AsyncState<WeatherData | null>;
  forecastWeather: AsyncState<ForecastWeatherData[]>;
}

type Action<T, P = undefined> = P extends undefined
  ? { type: T }
  : { type: T; payload: P };

export type AppAction =
  | Action<typeof APP_ACTIONS.SET_CURRENT_SEARCH_CITY, string>
  | Action<typeof APP_ACTIONS.CLEAR_CURRENT_SEARCH_CITY>

  | Action<typeof APP_ACTIONS.ADD_CITY_TO_FAVOURITES, string>
  | Action<typeof APP_ACTIONS.REMOVE_CITY_FROM_FAVOURITES, string>

  | Action<typeof APP_ACTIONS.SET_WEATHER, WeatherData | null>
  | Action<typeof APP_ACTIONS.LOADING_OPEN_WEATHER>
  | Action<typeof APP_ACTIONS.LOADED_OPEN_WEATHER>
  | Action<typeof APP_ACTIONS.ERROR_OPEN_WEATHER, string>

  | Action<typeof APP_ACTIONS.SET_FORECAST_WEATHER, ForecastWeatherData[]>
  | Action<typeof APP_ACTIONS.LOADING_FORECAST_WEATHER>
  | Action<typeof APP_ACTIONS.LOADED_FORECAST_WEATHER>
  | Action<typeof APP_ACTIONS.ERROR_FORECAST_WEATHER, string>;

export interface AppContextType {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}
