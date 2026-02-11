import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CurrentWeatherCard from "@/components/CurrentWeatherCard";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city: string) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`/weather?location=${city}`);

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      // backend already sends correct structure
      setWeatherData(data);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Could not fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background Image */}
   <img
  src={heroBg}
  alt="background"
  className="fixed inset-0 -z-10 w-full h-full object-cover opacity-20"
/>



      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 space-y-8 max-w-4xl">
        <div className="text-center space-y-2">
          <h2 className="text-xl md:text-2xl font-light text-muted-foreground">
            Check the weather, plan your day
          </h2>
        </div>

        <SearchBar onSearch={handleSearch} />

        {loading && (
          <p className="text-center text-muted-foreground">
            Loading weather...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        {/*  CORRECT WAY */}
        {weatherData && !loading && (
          <CurrentWeatherCard data={weatherData} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;
