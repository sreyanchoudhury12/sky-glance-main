import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="glass-card flex items-center rounded-2xl overflow-hidden p-1.5 transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/50">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name"
          className="flex-1 bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none text-base"
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl font-medium text-sm hover:brightness-110 transition-all duration-300 active:scale-95"
        >
          <Search size={18} />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
