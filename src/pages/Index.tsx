import { Layout } from "@/components/layout/Layout";
import { SearchBar } from "@/components/shared/SearchBar";
import { CategoryCard } from "@/components/shared/CategoryCard";
import { ListingCard } from "@/components/shared/ListingCard";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Car, 
  Mountain, 
  Wheat, 
  Wrench, 
  PiggyBank, 
  MoreHorizontal,
  ArrowRight,
  Shield,
  Clock,
  Users,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";
import { propertyListings, carListings, landListings, grainListings } from "@/data/mockData";

const categories = [
  {
    title: "Property",
    description: "Houses, apartments & commercial buildings",
    icon: Home,
    path: "/property",
    count: 1250,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Cars & Vehicles",
    description: "Cars, trucks, tractors & more",
    icon: Car,
    path: "/cars",
    count: 890,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Land",
    description: "Residential, commercial & agricultural",
    icon: Mountain,
    path: "/land",
    count: 456,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Grain",
    description: "Teff, wheat, maize & more",
    icon: Wheat,
    path: "/grain",
    count: 320,
    gradient: "from-yellow-500 to-amber-600",
  },
  {
    title: "Machines",
    description: "Industrial & agricultural equipment",
    icon: Wrench,
    path: "/machines",
    count: 210,
    gradient: "from-slate-500 to-gray-600",
  },
  {
    title: "Cattle",
    description: "Cows, sheep, goats & poultry",
    icon: PiggyBank,
    path: "/cattle",
    count: 175,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Other",
    description: "Wood, materials & miscellaneous",
    icon: MoreHorizontal,
    path: "/other",
    count: 340,
    gradient: "from-purple-500 to-violet-600",
  },
];

const stats = [
  { icon: Users, value: "50K+", label: "Active Users" },
  { icon: TrendingUp, value: "12K+", label: "Monthly Listings" },
  { icon: Shield, value: "100%", label: "Verified Sellers" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const featuredListings = [
  ...propertyListings.filter(l => l.featured).slice(0, 2),
  ...carListings.filter(l => l.featured).slice(0, 2),
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-16 md:py-24">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Ethiopia's Premier
              <span className="text-gradient block mt-2">Marketplace</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Buy, sell, or rent property, vehicles, land, grain, machinery, and livestock. 
              Connect with verified sellers across Ethiopia.
            </p>
          </div>

          <div className="max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <SearchBar
              categories={[
                { value: "property", label: "Property" },
                { value: "cars", label: "Cars" },
                { value: "land", label: "Land" },
                { value: "grain", label: "Grain" },
                { value: "machines", label: "Machines" },
                { value: "cattle", label: "Cattle" },
              ]}
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-xl bg-card/50 backdrop-blur-sm animate-fade-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore thousands of listings across multiple categories. Find exactly what you need.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.path}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Featured Listings</h2>
              <p className="text-muted-foreground">Hand-picked top deals for you</p>
            </div>
            <Link to="/property">
              <Button variant="outline-primary" className="hidden md:flex">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredListings.map((listing, index) => (
              <div
                key={listing.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ListingCard {...listing} />
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/property">
              <Button variant="outline-primary">
                View All Listings <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Start Selling?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of sellers on DELALA. List your property, vehicle, or products 
            and reach millions of potential buyers across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="accent" size="xl">
                Create Free Account
              </Button>
            </Link>
            <Link to="/about">
              <Button 
                variant="outline" 
                size="xl" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
