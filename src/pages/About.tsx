import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Brain, Shield, Stethoscope } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-8">About This Project</h1>

        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                This AI-powered skin disease prediction tool was developed to provide educational 
                insights into skin lesion analysis using advanced machine learning technology. 
                Our goal is to increase awareness about skin health and encourage early consultation 
                with medical professionals.
              </p>
              <p>
                By leveraging state-of-the-art computer vision and deep learning algorithms, 
                we aim to make preliminary skin health information more accessible to everyone.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-6 w-6 text-primary" />
                The Technology
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Our system uses convolutional neural networks (CNNs) trained on thousands of 
                dermatological images to identify patterns associated with various skin conditions. 
                The heatmap visualization shows which areas of your image the AI focused on when 
                making its prediction.
              </p>
              <p>
                <strong>Important:</strong> While our AI model has been trained on extensive datasets, 
                it should never replace professional medical advice. Machine learning models can make 
                mistakes, and skin conditions can be complex and varied.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                Your Privacy & Safety
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                We take your privacy seriously. Uploaded images are processed securely and are 
                not permanently stored on our servers. All analysis happens in real-time, and 
                no personal health information is collected or retained.
              </p>
              <p>
                This tool is designed for educational and informational purposes only. It is not 
                intended to diagnose, treat, cure, or prevent any disease. Always seek the advice 
                of your physician or other qualified health provider with any questions you may 
                have regarding a medical condition.
              </p>
            </CardContent>
          </Card>

          <div className="pt-8 text-center">
            <Link to="/predict">
              <Button size="lg">
                Try the Analysis Tool
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
