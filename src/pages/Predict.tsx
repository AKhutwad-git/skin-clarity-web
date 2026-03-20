import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";

const API_URL = "http://127.0.0.1:8000/api/v1/predict";

const Predict = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("Image size must be less than 10MB");
        return;
      }
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        toast.success("Image uploaded successfully");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    if (selectedImage) {
      sessionStorage.setItem("uploadedImage", selectedImage);
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const prediction = await response.json();
      navigate("/results", { state: { prediction } });
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error("An error occurred during analysis. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Upload Your Skin Image
          </h1>
          <p className="text-lg text-muted-foreground">
            Select a clear photo of the skin area you'd like to analyze
          </p>
        </div>

        {/* Upload Card */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle>Image Upload</CardTitle>
            <CardDescription>
              Accepted formats: JPEG, PNG (Max size: 10MB)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <label
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 transition-all"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-12 h-12 mb-4 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">JPEG or PNG</p>
              </div>
              <input
                id="image-upload"
                type="file"
                className="hidden"
                accept="image/jpeg,image/png"
                onChange={handleImageSelect}
              />
            </label>
          </CardContent>
        </Card>

        {/* Image Preview */}
        {selectedImage && (
          <Card className="mb-8 shadow-lg">
            <CardHeader>
              <CardTitle>Image Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <img
                  src={selectedImage}
                  alt="Preview"
                  className="max-w-md w-full h-auto rounded-lg border border-border"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Analyze Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            disabled={!selectedImage}
            onClick={handleAnalyze}
            className="px-8 py-6 text-lg shadow-lg"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Analyze Image
          </Button>
        </div>
      </div>

      {/* Loading Dialog */}
      <Dialog open={isAnalyzing} onOpenChange={() => {}}>
        <DialogContent className="sm:max-w-md [&>button]:hidden">
          <DialogHeader>
            <DialogTitle className="text-center">Analyzing Your Image</DialogTitle>
            <DialogDescription className="text-center">
              This may take a moment. Please wait...
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Progress value={progress} className="w-full" />
            <p className="text-center text-sm text-muted-foreground">
              {progress}% Complete
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Predict;
