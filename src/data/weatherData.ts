export interface CurrentWeather {
  city: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface ForecastDay {
  day: string;
  icon: string;
  minTemp: number;
  maxTemp: number;
  condition: string;
}

export interface WeatherDetails {
  sunrise: string;
  sunset: string;
  pressure: number;
  visibility: number;
  uvIndex: number;
}

export const currentWeather: CurrentWeather = {
  city: "New Delhi",
  temperature: 32,
  feelsLike: 35,
  condition: "Partly Cloudy",
  humidity: 58,
  windSpeed: 14,
  icon: "cloud-sun",
};

export const forecast: ForecastDay[] = [
  { day: "Mon", icon: "sun", minTemp: 24, maxTemp: 34, condition: "Sunny" },
  { day: "Tue", icon: "cloud-sun", minTemp: 23, maxTemp: 31, condition: "Partly Cloudy" },
  { day: "Wed", icon: "cloud-rain", minTemp: 21, maxTemp: 28, condition: "Rainy" },
  { day: "Thu", icon: "cloud-lightning", minTemp: 20, maxTemp: 27, condition: "Thunderstorm" },
  { day: "Fri", icon: "sun", minTemp: 22, maxTemp: 33, condition: "Sunny" },
];

export const weatherDetails: WeatherDetails = {
  sunrise: "5:42 AM",
  sunset: "7:18 PM",
  pressure: 1013,
  visibility: 10,
  uvIndex: 7,
};
