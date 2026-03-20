import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, ArrowLeft, FileText } from "lucide-react";
import { useLocation } from "react-router-dom";

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const predictionData = location.state?.prediction;
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  useEffect(() => {
    const storedImage = sessionStorage.getItem("uploadedImage");
    if (!storedImage || !predictionData) {
      navigate("/predict");
      return;
    }
    setUploadedImage(storedImage);
  }, [navigate, predictionData]);

  if (!uploadedImage || !predictionData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/predict")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            New Analysis
          </Button>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Analysis Results
          </h1>

          {/* Disclaimer */}
          <Alert variant="destructive" className="border-2">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="text-lg font-semibold">Result Disclaimer</AlertTitle>
            <AlertDescription className="text-base mt-2">
              This is an AI-generated prediction, <strong>not a medical diagnosis</strong>. 
              Confidence scores reflect the model's certainty, not a medical fact. 
              <strong> Consult a dermatologist.</strong>
            </AlertDescription>
          </Alert>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Image Visualization */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Your Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <img
                  src={uploadedImage}
                  alt="Uploaded skin lesion"
                  className="w-full h-auto rounded-lg border border-border"
                />
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>AI Focus Area (Heatmap)</CardTitle>
                <CardDescription>
                  Red/yellow areas indicate regions of interest identified by the AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <img
                  src={predictionData.heatmap_url}
                  alt="Heatmap visualization"
                  className="w-full h-auto rounded-lg border border-border"
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Predictions */}
          <div className="space-y-6">
            {/* Top Prediction */}
            <Card className="shadow-lg border-primary/50">
              <CardHeader>
                <CardTitle className="text-2xl">Top Prediction</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h2 className="text-4xl font-bold text-primary mb-4">
                    {predictionData.top_prediction.name}
                  </h2>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">Confidence Score</span>
                      <span className="font-semibold">{predictionData.top_prediction.confidence}%</span>
                    </div>
                    <Progress value={predictionData.top_prediction.confidence} className="h-3" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* All Predictions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>All Potential Matches</CardTitle>
                <CardDescription>Ranked by confidence level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictionData.all_predictions.map((pred, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{pred.name}</span>
                        <span className="font-semibold">{pred.confidence}%</span>
                      </div>
                      <Progress value={pred.confidence} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="shadow-lg border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  What to do next
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-3 text-sm">
                  <li className="text-foreground">
                    <strong>Do not panic.</strong> This is an AI prediction, not a diagnosis.
                  </li>
                  <li className="text-foreground">
                    <strong>Save this result</strong> (e.g., take a screenshot).
                  </li>
                  <li className="text-foreground">
                    <strong>Show this result to a certified dermatologist</strong> for a professional diagnosis.
                  </li>
                  <li className="text-foreground">
                    <strong>Schedule an appointment</strong> with a healthcare provider as soon as possible.
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link to="/predict">
            <Button size="lg" variant="outline">
              Analyze Another Image
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Results;
