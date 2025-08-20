import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  RotateCcw,
  Car,
  Eye,
  Timer
} from "lucide-react";

interface WatchVirtualTourModalProps {
  children: React.ReactNode;
  carName?: string;
  carYear?: number;
}

const WatchVirtualTourModal = ({ 
  children, 
  carName = "Vehicle",
  carYear 
}: WatchVirtualTourModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(180); // 3 minutes demo

  const tourSections = [
    { name: "Exterior Overview", time: "0:00", duration: "45s", active: currentTime < 45 },
    { name: "Interior Features", time: "0:45", duration: "60s", active: currentTime >= 45 && currentTime < 105 },
    { name: "Engine & Performance", time: "1:45", duration: "35s", active: currentTime >= 105 }
  ];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, you would control actual video playback
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Simulate video progress
  useState(() => {
    if (isPlaying && isOpen) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  });

  const resetTour = () => {
    setCurrentTime(0);
    setIsPlaying(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground flex items-center">
            <Eye className="mr-2 h-6 w-6 text-accent" />
            Virtual Tour
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Take an immersive 360° virtual tour of the {carName} {carYear && carYear}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Video Player Area */}
          <div className="relative bg-black rounded-xl overflow-hidden aspect-video">
            {/* Placeholder for video - in real implementation, this would be a video element */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
              <div className="text-center text-white space-y-4">
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <Car className="h-12 w-12 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{carName} {carYear}</h3>
                  <p className="text-gray-300">360° Virtual Experience</p>
                </div>
                
                {/* Simulate different tour views */}
                <div className="text-sm text-gray-300">
                  {currentTime < 45 && "📱 Viewing: Exterior Design & Features"}
                  {currentTime >= 45 && currentTime < 105 && "🏠 Viewing: Interior & Technology"}
                  {currentTime >= 105 && "⚙️ Viewing: Engine & Performance"}
                </div>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="space-y-3">
                {/* Progress Bar */}
                <div className="flex items-center space-x-3 text-white text-sm">
                  <span>{formatTime(currentTime)}</span>
                  <div className="flex-1 bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-200"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    ></div>
                  </div>
                  <span>{formatTime(duration)}</span>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      onClick={handlePlayPause}
                      size="sm"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button
                      onClick={handleMuteToggle}
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/10"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <Button
                      onClick={resetTour}
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/10"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      <Timer className="h-3 w-3 mr-1" />
                      Virtual Tour
                    </Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/10"
                    >
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tour Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tourSections.map((section, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border transition-all cursor-pointer ${
                  section.active 
                    ? 'bg-accent/10 border-accent text-accent' 
                    : 'bg-muted/50 border-border hover:bg-muted'
                }`}
                onClick={() => {
                  const timeMap = { 0: 0, 1: 45, 2: 105 };
                  setCurrentTime(timeMap[index as keyof typeof timeMap] || 0);
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{section.name}</h4>
                  <Badge variant={section.active ? "default" : "secondary"} className="text-xs">
                    {section.duration}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Start at {section.time}
                </p>
              </div>
            ))}
          </div>

          {/* Tour Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <p className="text-sm font-medium">360° Views</p>
              <p className="text-xs text-muted-foreground">Complete perspective</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Car className="h-6 w-6 text-accent" />
              </div>
              <p className="text-sm font-medium">HD Quality</p>
              <p className="text-xs text-muted-foreground">Crystal clear details</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Timer className="h-6 w-6 text-accent" />
              </div>
              <p className="text-sm font-medium">3 Min Tour</p>
              <p className="text-xs text-muted-foreground">Complete overview</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Play className="h-6 w-6 text-accent" />
              </div>
              <p className="text-sm font-medium">Interactive</p>
              <p className="text-xs text-muted-foreground">Click to explore</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Close Tour
            </Button>
            <div className="space-x-3">
              <Button variant="outline">
                Share Tour
              </Button>
              <Button className="btn-primary">
                Schedule Test Drive
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WatchVirtualTourModal;
