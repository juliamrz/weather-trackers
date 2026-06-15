import type {OpenWeatherResponse, OpenWeatherForecastResponse} from "@/api/types.ts";

class OpenWeatherAPI {
  private readonly API_KEY: string;
  private BASE_URL: string;

  constructor(apiKey: string, apiUrl: string) {
    this.API_KEY = apiKey;
    this.BASE_URL = apiUrl;
  }

  async getWeatherByCity(city: string): Promise<OpenWeatherResponse> {
    const response = await fetch(
      `${this.BASE_URL}/data/2.5/weather?q=${city}&units=metric&appid=${this.API_KEY}`
    );

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || response.statusText);
    }

    return data;
  }

  async fetchForecastWeatherByCity(city: string): Promise<OpenWeatherForecastResponse> {
    const response = await fetch(
      `${this.BASE_URL}/data/2.5/forecast?q=${city}&units=metric&appid=${this.API_KEY}`
    );

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || response.statusText);
    }

    return data;
  }
}

export default OpenWeatherAPI;
