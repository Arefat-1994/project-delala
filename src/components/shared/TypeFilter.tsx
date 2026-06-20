import { cn } from "@/lib/utils";

interface TypeFilterProps {
  types: { value: string; label: string; icon?: React.ReactNode }[];
  selectedType: string;
  onTypeChange: (type: string) => void;
}

export function TypeFilter({ types, selectedType, onTypeChange }: TypeFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {types.map((type) => (
        <button
          key={type.value}
          onClick={() => onTypeChange(type.value)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
            selectedType === type.value
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
        >
          {type.icon && <span className="mr-2">{type.icon}</span>}
          {type.label}
        </button>
      ))}
    </div>
  );
}
