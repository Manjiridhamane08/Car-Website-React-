import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScheduleTestDriveModal from "@/components/ScheduleTestDriveModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";
import { 
  ArrowLeft, 
  Star, 
  Fuel, 
  Settings, 
  Users, 
  Calendar,
  MapPin,
  Phone,
  Heart,
  Share2,
  Calculator,
  ShieldCheck,
  Gauge,
  Zap,
  Car,
  Award,
  CheckCircle
} from "lucide-react";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  // Mock car data - in a real app, this would be fetched based on the ID
  const carData = {
    1: {
      id: 1,
      name: "BMW M3 Competition",
      year: 2024,
      price: 89500,
      originalPrice: 95000,
      images: [
        "https://images.pexels.com/photos/18285527/pexels-photo-18285527.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/13781/pexels-photo-13781.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/9764732/pexels-photo-9764732.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/18285527/pexels-photo-18285527.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop&brightness=110"
      ],
      fuel: "Gasoline",
      transmission: "Automatic",
      seats: 5,
      mileage: "12 miles",
      rating: 4.9,
      reviews: 127,
      badge: "New",
      vin: "WBSDX9C55P5C12345",
      stockNumber: "BM2024001",
      location: "Los Angeles, CA",
      features: ["Sport Package", "Premium Audio", "Navigation", "Heated Seats", "Sunroof"],
      description: "Experience the pinnacle of performance with the BMW M3 Competition. This exceptional sedan combines luxury with track-ready capabilities, featuring a twin-turbo inline-6 engine delivering 503 horsepower.",
      specifications: {
        engine: "3.0L Twin-Turbo Inline-6",
        horsepower: "503 hp",
        torque: "479 lb-ft",
        acceleration: "3.8 seconds (0-60 mph)",
        topSpeed: "180 mph",
        fuelEconomy: "16/23 mpg",
        drivetrain: "All-Wheel Drive",
        weight: "3,891 lbs",
        length: "185.7 in",
        width: "73.9 in",
        height: "56.8 in"
      },
      standardFeatures: [
        "M Sport Differential",
        "Adaptive M Suspension",
        "M Sport Brakes",
        "19-inch M Wheels",
        "LED Headlights",
        "Harman Kardon Audio",
        "Apple CarPlay/Android Auto",
        "Wireless Charging",
        "Dual-Zone Climate Control",
        "Power Seats with Memory"
      ],
      safetyFeatures: [
        "Automatic Emergency Braking",
        "Blind Spot Monitoring",
        "Lane Departure Warning",
        "Adaptive Cruise Control",
        "Parking Sensors",
        "Backup Camera",
        "Tire Pressure Monitoring",
        "Electronic Stability Control"
      ]
    },
    2: {
      id: 2,
      name: "Mercedes-Benz E-Class",
      year: 2023,
      price: 67800,
      originalPrice: 72000,
      images: [
        "https://images.pexels.com/photos/9459158/pexels-photo-9459158.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/15535501/pexels-photo-15535501.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/13781/pexels-photo-13781.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
        "https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop"
      ],
      fuel: "Hybrid",
      transmission: "Automatic",
      seats: 5,
      mileage: "8,500 miles",
      rating: 4.8,
      reviews: 89,
      badge: "Popular",
      vin: "WDDZF8JB0PA123456",
      stockNumber: "MB2023045",
      location: "Los Angeles, CA",
      features: ["AMG Line", "Panoramic Roof", "Wireless Charging", "Premium Package"],
      description: "The Mercedes-Benz E-Class represents the perfect balance of luxury, technology, and efficiency. This sophisticated sedan offers premium comfort with innovative hybrid technology.",
      specifications: {
        engine: "2.0L Turbo + Electric Motor",
        horsepower: "375 hp",
        torque: "384 lb-ft",
        acceleration: "5.3 seconds (0-60 mph)",
        topSpeed: "155 mph",
        fuelEconomy: "25/28 mpg",
        drivetrain: "Rear-Wheel Drive",
        weight: "4,056 lbs",
        length: "194.3 in",
        width: "73.0 in",
        height: "58.1 in"
      },
      standardFeatures: [
        "MBUX Infotainment",
        "12.3-inch Digital Display",
        "Burmester Audio",
        "AMG Styling Package",
        "Panoramic Sunroof",
        "Ambient Lighting",
        "Power Trunk",
        "Keyless Entry",
        "Multi-Zone Climate",
        "Memory Seats"
      ],
      safetyFeatures: [
        "Active Brake Assist",
        "Attention Assist",
        "Blind Spot Assist",
        "Active Lane Keeping",
        "Adaptive Cruise Control",
        "360-Degree Camera",
        "Parking Pilot",
        "Traffic Sign Assist"
      ]
    }
  };

  const car = carData[parseInt(id as string) || 1] || carData[1];

  const handleImageNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentImageIndex(currentImageIndex === 0 ? car.images.length - 1 : currentImageIndex - 1);
    } else {
      setCurrentImageIndex(currentImageIndex === car.images.length - 1 ? 0 : currentImageIndex + 1);
    }
  };

  const calculateMonthlyPayment = (price: number, downPayment: number = 10000, term: number = 60, apr: number = 4.5) => {
    const principal = price - downPayment;
    const monthlyRate = apr / 100 / 12;
    const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
    return Math.round(monthlyPayment);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Inventory
            </button>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{car.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-xl bg-muted">
                <img
                  src={car.images[currentImageIndex]}
                  alt={`${car.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <Badge 
                  className="absolute top-4 left-4" 
                  variant={car.badge === "New" ? "default" : "secondary"}
                >
                  {car.badge}
                </Badge>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsLiked(!isLiked)}
                    className="bg-background/90 backdrop-blur-sm"
                  >
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-background/90 backdrop-blur-sm"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Navigation Arrows */}
                <button
                  onClick={() => handleImageNavigation('prev')}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/90 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleImageNavigation('next')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/90 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-colors"
                >
                  <ArrowLeft className="h-5 w-5 rotate-180" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm">
                  {currentImageIndex + 1} / {car.images.length}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {car.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      currentImageIndex === index ? 'border-accent' : 'border-border'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Detailed Information Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="safety">Safety</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">Vehicle Description</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {car.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2">
                        <Fuel className="h-5 w-5 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">Fuel Type</p>
                          <p className="font-medium">{car.fuel}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Settings className="h-5 w-5 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">Transmission</p>
                          <p className="font-medium">{car.transmission}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">Seating</p>
                          <p className="font-medium">{car.seats} seats</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Gauge className="h-5 w-5 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">Mileage</p>
                          <p className="font-medium">{car.mileage}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="specs" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">Technical Specifications</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(car.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="features" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">Standard Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {car.standardFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="safety" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">Safety Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {car.safetyFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <ShieldCheck className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Pricing and Actions */}
          <div className="space-y-6">
            {/* Price and Basic Info */}
            <Card className="sticky top-6">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">{car.name}</h1>
                  <p className="text-muted-foreground">{car.year}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{car.rating}</span>
                    </div>
                    <span className="text-muted-foreground">({car.reviews} reviews)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-accent">${car.price.toLocaleString()}</span>
                    {car.originalPrice > car.price && (
                      <span className="text-lg text-muted-foreground line-through">
                        ${car.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-green-600 font-medium">
                    Save ${(car.originalPrice - car.price).toLocaleString()}
                  </p>
                </div>

                {/* Monthly Payment Calculator */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calculator className="h-5 w-5 text-accent" />
                    <h4 className="font-medium">Estimated Monthly Payment</h4>
                  </div>
                  <p className="text-2xl font-bold text-accent">
                    ${calculateMonthlyPayment(car.price)}/mo
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Based on $10,000 down, 60 months @ 4.5% APR
                  </p>
                </div>

                {/* Vehicle Info */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stock #</span>
                    <span className="font-medium">{car.stockNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VIN</span>
                    <span className="font-medium">{car.vin}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Location</span>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4 text-accent" />
                      <span className="font-medium">{car.location}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <ScheduleTestDriveModal
                    carName={car.name}
                    carYear={car.year}
                    carImage={car.images[0]}
                  >
                    <Button className="w-full btn-primary text-lg py-3">
                      Schedule Test Drive
                    </Button>
                  </ScheduleTestDriveModal>
                  <Button variant="outline" className="w-full">
                    <Calculator className="mr-2 h-4 w-4" />
                    Get Financing Quote
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Phone className="mr-2 h-4 w-4" />
                    Call (555) 123-4567
                  </Button>
                </div>

                {/* Dealer Info */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                      <span className="text-accent-foreground font-bold">A</span>
                    </div>
                    <div>
                      <p className="font-medium">AutoHaus Premium Cars</p>
                      <p className="text-sm text-muted-foreground">Certified Dealer</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
