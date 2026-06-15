import type {PropsWithChildren} from "react";
import {useReducer, useEffect} from "react";
import {AppContext, initialState} from "@/context/App/AppContext.ts";
import type {AppState, AppAction} from "@/context/App/app.types.ts";
import {setSuccess, setLoading, setError} from "@/context/App/app.helpers.ts";
import {APP_ACTIONS} from "@/context/App/app.constants.ts";

const reducer = (state: AppState, action: AppAction) => {
  switch (action.type) {
    case APP_ACTIONS.SET_CURRENT_SEARCH_CITY:
      return {
        ...state,
        currentSearchCity: action.payload,
      }
    case APP_ACTIONS.CLEAR_CURRENT_SEARCH_CITY:
      return {
        ...state,
        currentSearchCity: '',
      }
    case APP_ACTIONS.ADD_CITY_TO_FAVOURITES:
      return {
        ...state,
        favouritesCity: state.favouritesCity.includes(action.payload)
          ? state.favouritesCity
          : [...state.favouritesCity, action.payload],
      }
    case APP_ACTIONS.REMOVE_CITY_FROM_FAVOURITES:
      return {
        ...state,
        favouritesCity: state.favouritesCity.filter(item => item !== action.payload),
      }
    case APP_ACTIONS.SET_WEATHER:
      return {
        ...state,
        weather: setSuccess(state.weather, action.payload),
      }
    case APP_ACTIONS.LOADING_OPEN_WEATHER:
      return {
        ...state,
        weather: setLoading(state.weather),
      }
    case APP_ACTIONS.ERROR_OPEN_WEATHER:
      return {
        ...state,
        weather: setError(state.weather, action.payload),
      }
    case APP_ACTIONS.SET_FORECAST_WEATHER:
      return {
        ...state,
        forecastWeather: setSuccess(state.forecastWeather, action.payload),
      }
    case APP_ACTIONS.LOADING_FORECAST_WEATHER:
      return {
        ...state,
        forecastWeather: setLoading(state.forecastWeather),
      }
    case APP_ACTIONS.ERROR_FORECAST_WEATHER:
      return {
        ...state,
        forecastWeather: setError(state.forecastWeather, action.payload),
      }
    default:
      return state;
  }
}

const init = (initialState: AppState) => initialState;

const AppProvider = (props: PropsWithChildren<object>) => {
  const { children } = props;

  const [ state, dispatch ] = useReducer(reducer, initialState, init);

  const app = { state, dispatch }

  useEffect(() => {
    localStorage.setItem(
      'favoriteCities',
      JSON.stringify(state.favouritesCity)
    );
  }, [state.favouritesCity]);

  return (
    <AppContext.Provider value={app}>
      {children}
    </AppContext.Provider>
  )
}

export default AppProvider;
