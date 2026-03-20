import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-8">Legal Disclaimer</h1>

        <Alert variant="destructive" className="border-2 mb-8">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle className="text-lg font-semibold">Important Notice</AlertTitle>
          <AlertDescription className="text-base mt-2">
            This tool provides AI-generated predictions for educational purposes only. 
            It is <strong>NOT</strong> a substitute for professional medical advice, 
            diagnosis, or treatment.
          </AlertDescription>
        </Alert>

        <div className="space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Medical Disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                The information provided by this AI-powered skin disease prediction tool 
                is for informational and educational purposes only. The tool is designed to 
                provide general information about skin conditions based on image analysis, 
                but it should never be used as a replacement for professional medical advice.
              </p>
              <p>
                <strong>You should always consult with a qualified healthcare provider</strong> 
                before making any decisions related to your health. Never disregard professional 
                medical advice or delay in seeking it because of information you received from 
                this tool.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Accuracy and Limitations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                While our AI model has been trained on extensive datasets, it is not perfect 
                and may produce incorrect predictions. Factors such as image quality, lighting, 
                camera angle, and skin type variations can all affect the accuracy of predictions.
              </p>
              <p>
                This tool should be viewed as a preliminary educational resource, not a 
                diagnostic tool. Many skin conditions have similar visual characteristics, 
                and only a trained medical professional can provide an accurate diagnosis 
                through proper examination.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>No Doctor-Patient Relationship</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Use of this tool does not create a doctor-patient relationship. The tool 
                provides automated analysis based on machine learning algorithms and does 
                not involve consultation with medical professionals.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Emergency Situations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                If you believe you have a medical emergency, immediately call your local 
                emergency number (such as 911 in the United States) or go to the nearest 
                emergency room. Do not rely on this tool for emergency medical situations.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                To the fullest extent permitted by law, we disclaim all liability for any 
                damages or injuries resulting from your use of this tool or reliance on the 
                information it provides. This includes, but is not limited to, direct, 
                indirect, incidental, consequential, and punitive damages.
              </p>
              <p>
                By using this tool, you acknowledge and agree that you are using it at your 
                own risk and that you will not hold us liable for any decisions you make 
                based on the information provided.
              </p>
            </CardContent>
          </Card>

          <div className="pt-8">
            <p className="text-sm text-muted-foreground text-center">
              By using this tool, you acknowledge that you have read, understood, and agree 
              to the terms outlined in this disclaimer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
