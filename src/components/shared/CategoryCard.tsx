import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  count: number;
  gradient?: string;
}

export function CategoryCard({
  title,
  description,
  icon: Icon,
  path,
  count,
  gradient = "from-primary to-primary/80",
}: CategoryCardProps) {
  return (
    <Link to={path} className="group">
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />
        <div className="relative">
          <div
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradient} text-primary-foreground mb-4`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <span className="text-sm font-medium text-primary">
            {count.toLocaleString()} listings →
          </span>
        </div>
      </div>
    </Link>
  );
}
