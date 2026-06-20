import { cn } from "@/lib/utils";

interface SaleRentTabsProps {
  activeTab: "sale" | "rent";
  onTabChange: (tab: "sale" | "rent") => void;
  showRent?: boolean;
}

export function SaleRentTabs({ activeTab, onTabChange, showRent = true }: SaleRentTabsProps) {
  return (
    <div className="inline-flex p-1 bg-secondary rounded-xl">
      <button
        onClick={() => onTabChange("sale")}
        className={cn(
          "px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
          activeTab === "sale"
            ? "bg-card text-foreground shadow-md"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        For Sale
      </button>
      {showRent && (
        <button
          onClick={() => onTabChange("rent")}
          className={cn(
            "px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
            activeTab === "rent"
              ? "bg-card text-foreground shadow-md"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          For Rent
        </button>
      )}
    </div>
  );
}
