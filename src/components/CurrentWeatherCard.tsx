import { Droplets, Wind, Thermometer } from "lucide-react";
import WeatherIcon from "./WeatherIcon";

interface CurrentWeatherCardProps {
  data: {
    city: string;
    temperature: number;
    condition: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    feelsLike: number;
  };
}

const CurrentWeatherCard = ({ data }: CurrentWeatherCardProps) => {
  return (
    <div className="glass-card rounded-3xl p-6 md:p-8 animate-fade-up">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: City & Temp */}
        <div className="text-center md:text-left">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            Current Weather
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mt-1">
            {data.city}
          </h2>

          <div className="flex items-end gap-2 mt-3 justify-center md:justify-start">
            <span className="text-7xl md:text-8xl font-extrabold gradient-text leading-none">
              {data.temperature}°
            </span>
            <span className="text-muted-foreground text-lg mb-3">C</span>
          </div>

          <p className="text-muted-foreground mt-2 text-base">
            {data.condition}
          </p>
        </div>

        {/* Center: Weather Icon */}
        <div className="animate-float">
          <WeatherIcon
            name={data.icon}
            size={100}
            className="text-primary drop-shadow-lg"
          />
        </div>

        {/* Right: Extra Details */}
        <div className="flex md:flex-col gap-6 md:gap-4">

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Droplets size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="font-semibold">{data.humidity}%</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Wind size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="font-semibold">{data.windSpeed} km/h</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Thermometer size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Feels Like</p>
              <p className="font-semibold">{data.feelsLike}°C</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
