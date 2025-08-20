import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { ArrowLeft, Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  suggestedContent?: string[];
}

const PlaceholderPage = ({ title, description, suggestedContent }: PlaceholderPageProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center">
              <Construction className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">{title}</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {description}
          </p>
          
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                This page is under construction
              </h3>
              <p className="text-muted-foreground mb-6">
                We're working hard to bring you an amazing experience. This page will include:
              </p>
              
              {suggestedContent && (
                <ul className="text-left space-y-2 text-muted-foreground mb-6">
                  {suggestedContent.map((item, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              <p className="text-sm text-muted-foreground mb-6">
                Need something specific? Let us know and we can prioritize building this page for you!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  onClick={() => window.history.back()}
                  className="flex items-center"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Go Back
                </Button>
                <Button className="btn-primary">
                  Return to Homepage
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
