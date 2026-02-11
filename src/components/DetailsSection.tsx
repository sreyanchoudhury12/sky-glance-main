import { Sunrise, Sunset, Gauge, Eye, ShieldAlert } from "lucide-react";
import type { WeatherDetails } from "@/data/weatherData";

interface DetailsSectionProps {
  data: WeatherDetails;
}

const details = (data: WeatherDetails) => [
  { label: "Sunrise", value: data.sunrise, icon: Sunrise },
  { label: "Sunset", value: data.sunset, icon: Sunset },
  { label: "Pressure", value: `${data.pressure} hPa`, icon: Gauge },
  { label: "Visibility", value: `${data.visibility} km`, icon: Eye },
  { label: "UV Index", value: `${data.uvIndex}`, icon: ShieldAlert },
];

const DetailsSection = ({ data }: DetailsSectionProps) => {
  return (
    <div className="animate-fade-up animation-delay-300">
      <h3 className="text-lg font-semibold mb-4">Weather Details</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {details(data).map((item) => (
          <div
            key={item.label}
            className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-muted/30 transition-all duration-300"
          >
            <item.icon size={22} className="text-primary" />
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="font-semibold text-sm">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailsSection;
