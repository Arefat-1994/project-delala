import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SearchBar } from "@/components/shared/SearchBar";
import { ListingCard } from "@/components/shared/ListingCard";
import { SaleRentTabs } from "@/components/shared/SaleRentTabs";
import { TypeFilter } from "@/components/shared/TypeFilter";
import { machineListings, machineTypes } from "@/data/mockData";
import { Wrench } from "lucide-react";

export default function MachinesPage() {
  const [activeTab, setActiveTab] = useState<"sale" | "rent">("sale");
  const [selectedType, setSelectedType] = useState("all");

  const filteredListings = machineListings.filter((listing) => {
    const matchesTab = listing.type === activeTab;
    const matchesType = selectedType === "all" || listing.category === selectedType;
    return matchesTab && matchesType;
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-slate-500 to-gray-600">
              <Wrench className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Machines & Equipment</h1>
              <p className="text-muted-foreground">Industrial, construction & agricultural machinery</p>
            </div>
          </div>

          <SearchBar
            categories={machineTypes}
            showFilters={true}
          />
        </div>
      </section>

      {/* Listings */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <SaleRentTabs activeTab={activeTab} onTabChange={setActiveTab} />
            <TypeFilter
              types={machineTypes}
              selectedType={selectedType}
              onTypeChange={setSelectedType}
            />
          </div>

          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredListings.map((listing, index) => (
                <div
                  key={listing.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ListingCard {...listing} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Wrench className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No machinery found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
