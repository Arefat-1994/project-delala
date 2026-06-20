import { useState } from "react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchBarProps {
  onSearch?: (query: string, location: string, category: string) => void;
  categories?: { value: string; label: string }[];
  showFilters?: boolean;
}

export function SearchBar({
  onSearch,
  categories = [],
  showFilters = true,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    onSearch?.(query, location, category);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row gap-3 p-4 bg-card rounded-2xl border border-border shadow-lg">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        <div className="flex-1 relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="pl-10 h-12 bg-secondary border-0"
          />
        </div>

        {categories.length > 0 && (
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="md:w-48 h-12 bg-secondary border-0">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <div className="flex gap-2">
          {showFilters && (
            <Button variant="outline" size="lg" className="h-12 px-4">
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          )}
          <Button variant="hero" size="lg" className="h-12 px-8" onClick={handleSearch}>
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
