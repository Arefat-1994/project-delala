import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SearchBar } from "@/components/shared/SearchBar";
import { ListingCard } from "@/components/shared/ListingCard";
import { TypeFilter } from "@/components/shared/TypeFilter";
import { cattleListings, cattleTypes } from "@/data/mockData";
import { PiggyBank } from "lucide-react";

export default function CattlePage() {
  const [selectedType, setSelectedType] = useState("all");

  const filteredListings = cattleListings.filter((listing) => {
    return selectedType === "all" || listing.category === selectedType;
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary/50 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600">
              <PiggyBank className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Cattle & Livestock</h1>
              <p className="text-muted-foreground">Cows, sheep, goats, poultry & more</p>
            </div>
          </div>

          <SearchBar
            categories={cattleTypes}
            showFilters={true}
          />
        </div>
      </section>

      {/* Listings */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="inline-flex p-1 bg-secondary rounded-xl">
              <span className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-card text-foreground shadow-md">
                For Sale
              </span>
            </div>
            <TypeFilter
              types={cattleTypes}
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
              <PiggyBank className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No livestock found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
