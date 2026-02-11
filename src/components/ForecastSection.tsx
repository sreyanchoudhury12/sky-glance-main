import WeatherIcon from "./WeatherIcon";
import type { ForecastDay } from "@/data/weatherData";

interface ForecastSectionProps {
  data: ForecastDay[];
}

const ForecastSection = ({ data }: ForecastSectionProps) => {
  return (
    <div className="animate-fade-up animation-delay-200">
      <h3 className="text-lg font-semibold mb-4">5-Day Forecast</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {data.map((day, i) => (
          <div
            key={day.day}
            className="glass-card rounded-2xl p-4 min-w-[130px] flex-shrink-0 flex flex-col items-center gap-3 hover:bg-muted/30 transition-all duration-300 hover:-translate-y-1 cursor-default"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <p className="text-sm font-medium text-muted-foreground">{day.day}</p>
            <WeatherIcon name={day.icon} size={36} className="text-primary" />
            <p className="text-xs text-muted-foreground">{day.condition}</p>
            <div className="flex gap-2 text-sm">
              <span className="font-bold">{day.maxTemp}°</span>
              <span className="text-muted-foreground">{day.minTemp}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastSection;
