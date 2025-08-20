import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScheduleTestDriveModal from "@/components/ScheduleTestDriveModal";
import WatchVirtualTourModal from "@/components/WatchVirtualTourModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { 
  Search, 
  Filter, 
  Star, 
  Fuel, 
  Settings, 
  Users, 
  Calendar,
  ArrowRight,
  Play,
  Award,
  Shield,
  Wrench
} from "lucide-react";

const Index = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const featuredCars = [
    {
      id: 1,
      name: "BMW M3 Competition",
      year: 2024,
      price: 89500,
      image: "https://images.pexels.com/photos/18285527/pexels-photo-18285527.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
      fuel: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      mileage: "12 miles",
      rating: 4.9,
      badge: "New",
      features: ["Sport Package", "Premium Audio", "Navigation"]
    },
    {
      id: 2,
      name: "Mercedes-Benz E-Class",
      year: 2023,
      price: 67800,
      image: "https://images.pexels.com/photos/9459158/pexels-photo-9459158.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
      fuel: "Hybrid",
      transmission: "Automatic",
      seats: 5,
      mileage: "8,500 miles",
      rating: 4.8,
      badge: "Popular",
      features: ["AMG Line", "Panoramic Roof", "Wireless Charging"]
    },
    {
      id: 3,
      name: "Audi RS6 Avant",
      year: 2024,
      price: 125000,
      image: "https://images.pexels.com/photos/7727193/pexels-photo-7727193.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
      fuel: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      mileage: "New",
      rating: 4.9,
      badge: "Luxury",
      features: ["Quattro AWD", "Virtual Cockpit", "Bang & Olufsen"]
    },
    {
      id: 4,
      name: "Tesla Model S Plaid",
      year: 2024,
      price: 129990,
      image: "https://images.pexels.com/photos/28576666/pexels-photo-28576666.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
      fuel: "Electric",
      transmission: "Automatic",
      seats: 5,
      mileage: "150 miles",
      rating: 4.7,
      badge: "Electric",
      features: ["Autopilot", "Supercharging", "Glass Roof"]
    }
  ];

  const stats = [
    { label: "Cars Sold", value: "15,000+", icon: Award },
    { label: "Happy Customers", value: "12,500+", icon: Users },
    { label: "Years Experience", value: "25+", icon: Calendar },
    { label: "Service Centers", value: "45+", icon: Wrench }
  ];

  const services = [
    {
      title: "Financing Options",
      description: "Flexible financing solutions with competitive rates",
      icon: Shield
    },
    {
      title: "Trade-In Value",
      description: "Get the best value for your current vehicle",
      icon: ArrowRight
    },
    {
      title: "Extended Warranty",
      description: "Comprehensive protection for your investment",
      icon: Award
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/95"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="w-fit bg-accent/10 text-accent border-accent/20">
                  Premium Car Dealership
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Find Your
                  <span className="text-accent block">Dream Car</span>
                  Today
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Discover our extensive collection of premium vehicles. From luxury sedans to high-performance sports cars, we have the perfect ride for you.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/inventory">
                  <Button size="lg" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                    Browse Inventory
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <WatchVirtualTourModal>
                  <Button variant="outline" size="lg" className="text-lg px-8 py-4 w-full sm:w-auto">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Virtual Tour
                  </Button>
                </WatchVirtualTourModal>
              </div>

              {/* Quick Search */}
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Search Cars
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Make, model, or keyword"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-accent focus:border-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Price Range
                    </label>
                    <select className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-accent focus:border-accent">
                      <option>Any Price</option>
                      <option>$0 - $25,000</option>
                      <option>$25,000 - $50,000</option>
                      <option>$50,000 - $100,000</option>
                      <option>$100,000+</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Button className="w-full btn-primary py-3">
                      <Filter className="mr-2 h-5 w-5" />
                      Search
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/18285527/pexels-photo-18285527.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="BMW M3 Competition - Featured Car"
                  className="rounded-2xl car-shadow w-full"
                />
                <div className="absolute bottom-6 left-6 bg-background/95 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                  <p className="text-sm font-medium text-foreground">Featured Vehicle</p>
                  <p className="text-lg font-bold text-accent">BMW M3 Competition 2024</p>
                  <p className="text-sm text-muted-foreground">Starting at $89,500</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured Vehicles
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of premium vehicles, each offering exceptional performance and luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredCars.map((car) => (
              <Card key={car.id} className="car-card group">
                <Link to={`/car/${car.id}`} className="block">
                  <div className="relative overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge
                      className="absolute top-3 left-3"
                      variant={car.badge === "New" ? "default" : "secondary"}
                    >
                      {car.badge}
                    </Badge>
                    <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full p-2">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{car.rating}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground hover:text-accent transition-colors">{car.name}</h3>
                        <p className="text-muted-foreground">{car.year}</p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Fuel className="h-4 w-4" />
                          <span>{car.fuel}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Settings className="h-4 w-4" />
                          <span>{car.transmission}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{car.seats} seats</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-2xl font-bold text-accent">
                            ${car.price.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted-foreground">{car.mileage}</p>
                        </div>
                        <Button size="sm" variant="outline" className="hover:bg-accent hover:text-accent-foreground">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/inventory">
              <Button size="lg" className="btn-primary">
                View All Inventory
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Why Choose AutoHaus?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide comprehensive services to make your car buying experience seamless and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Schedule a test drive today and experience the AutoHaus difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ScheduleTestDriveModal>
              <Button size="lg" className="btn-primary text-lg px-8 py-4">
                Schedule Test Drive
              </Button>
            </ScheduleTestDriveModal>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                Contact Sales Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">A</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">AutoHaus</h3>
                  <p className="text-sm text-muted-foreground">Premium Cars</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Your trusted partner in finding the perfect vehicle. With over 25 years of experience, we're committed to exceptional service and quality cars.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="/inventory" className="block text-muted-foreground hover:text-accent transition-colors">
                  Browse Inventory
                </a>
                <a href="/services" className="block text-muted-foreground hover:text-accent transition-colors">
                  Services
                </a>
                <a href="/financing" className="block text-muted-foreground hover:text-accent transition-colors">
                  Financing
                </a>
                <a href="/contact" className="block text-muted-foreground hover:text-accent transition-colors">
                  Contact Us
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Contact Info</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>(555) 123-4567</p>
                <p>info@autohaus.com</p>
                <p>123 Auto Street<br />Los Angeles, CA 90210</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 AutoHaus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
