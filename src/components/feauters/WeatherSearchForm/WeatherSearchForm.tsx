import type {FormEvent} from "react";
import TextInput from "@/components/ui/TextInput/TextInput.tsx";
import {APP_ACTIONS} from "@/context/App/app.constants.ts";
import {useAppContext} from "@/hooks/useAppContext.ts";
import useOpenWeather from "@/hooks/useOpenWeather.ts";
import Alert from "@/components/ui/Alert/Alert.tsx";
import Loader from "@/components/ui/Loader/Loader.tsx";

const WeatherSearchForm = () => {
  const { state, dispatch } = useAppContext();
  const { fetchWeatherByCity } = useOpenWeather();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    fetchWeatherByCity(state.currentSearchCity);
    dispatch({ type: APP_ACTIONS.CLEAR_CURRENT_SEARCH_CITY });
  }

  const setActiveCity = (city: string) => {
    dispatch({ type: APP_ACTIONS.SET_CURRENT_SEARCH_CITY, payload: city })
  }

  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        name="searchCity"
        value={state.currentSearchCity}
        onChange={setActiveCity}
        placeholder="Search for a city..."
      />
      {state.weather.isError && <Alert message={state.weather.errorMessage} viewType="error" />}
      {state.weather.isLoading && <Loader />}
    </form>
  )
}

export default WeatherSearchForm;
