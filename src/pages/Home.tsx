import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
              Get AI-Powered Insights on Your{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Skin Concern
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Upload a photo of your skin lesion for an informational, AI-driven analysis. 
              This tool is for educational purposes only.
            </p>

            {/* Medical Disclaimer */}
            <div className="max-w-3xl mx-auto mt-12">
              <Alert variant="destructive" className="border-2">
                <AlertCircle className="h-5 w-5" />
                <AlertTitle className="text-lg font-semibold">Medical Disclaimer</AlertTitle>
                <AlertDescription className="text-base mt-2">
                  This is <strong>not a medical diagnosis</strong>. This tool is for informational 
                  purposes only and does not replace a consultation with a certified dermatologist. 
                  Please consult a medical professional for any health concerns.
                </AlertDescription>
              </Alert>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <Link to="/predict">
                <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                  Upload Image to Analyze
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <nav className="flex justify-center space-x-8 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/disclaimer" className="hover:text-primary transition-colors">
              Disclaimer
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Home;
