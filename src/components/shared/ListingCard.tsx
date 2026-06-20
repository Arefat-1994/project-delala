import { Link } from "react-router-dom";
import { MapPin, Calendar, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  image: string;
  category: string;
  type: "sale" | "rent";
  date: string;
  featured?: boolean;
}

export function ListingCard({
  id,
  title,
  price,
  location,
  image,
  category,
  type,
  date,
  featured = false,
}: ListingCardProps) {
  return (
    <Link to={`/listing/${id}`} className="group">
      <div
        className={`overflow-hidden rounded-2xl bg-card border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
          featured ? "border-accent" : "border-border"
        }`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={type === "sale" ? "default" : "secondary"}>
              For {type === "sale" ? "Sale" : "Rent"}
            </Badge>
            {featured && (
              <Badge className="bg-accent text-accent-foreground">Featured</Badge>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-card/80 backdrop-blur-sm hover:bg-card"
            onClick={(e) => {
              e.preventDefault();
              // Handle favorite
            }}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </div>

          <p className="text-xl font-bold text-primary mb-3">
            ETB {price.toLocaleString()}
            {type === "rent" && (
              <span className="text-sm font-normal text-muted-foreground">
                /month
              </span>
            )}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
