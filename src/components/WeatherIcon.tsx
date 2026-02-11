import { Sun, CloudSun, CloudRain, CloudLightning, Cloud, Snowflake, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  sun: Sun,
  "cloud-sun": CloudSun,
  "cloud-rain": CloudRain,
  "cloud-lightning": CloudLightning,
  cloud: Cloud,
  snowflake: Snowflake,
};

interface WeatherIconProps {
  name: string;
  size?: number;
  className?: string;
}

const WeatherIcon = ({ name, size = 24, className = "" }: WeatherIconProps) => {
  const Icon = iconMap[name] || Sun;
  return <Icon size={size} className={className} />;
};

export default WeatherIcon;
