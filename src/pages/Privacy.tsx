import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Data Collection and Usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground">
            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Information We Collect
              </h3>
              <p>
                When you use our skin disease prediction tool, we temporarily process the images 
                you upload. These images are analyzed in real-time and are not permanently stored 
                on our servers. We do not collect personally identifiable information unless you 
                explicitly provide it.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                How We Use Your Data
              </h3>
              <p>
                Uploaded images are used solely for the purpose of providing AI-powered analysis 
                of skin conditions. All processing happens in real-time, and images are discarded 
                immediately after analysis is complete.
              </p>
              <p className="mt-2">
                In some cases, anonymized image data may be used for research purposes to improve 
                our AI models. All such data is stripped of any identifying information before use.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Data Security
              </h3>
              <p>
                We implement industry-standard security measures to protect your data during 
                transmission and processing. All communications with our servers are encrypted 
                using SSL/TLS protocols.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Third-Party Services
              </h3>
              <p>
                We may use third-party services for analytics and performance monitoring. 
                These services do not have access to your uploaded images and only collect 
                aggregated, non-personal usage statistics.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Your Rights
              </h3>
              <p>
                You have the right to know what data we collect and how it's used. Since we 
                don't permanently store your images or personal information, there is no data 
                to request for deletion or modification.
              </p>
            </section>

            <section>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Changes to This Policy
              </h3>
              <p>
                We may update this privacy policy from time to time. Any changes will be posted 
                on this page with an updated revision date.
              </p>
            </section>

            <section className="pt-4 border-t border-border">
              <p className="text-sm">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
              </p>
              <p className="text-sm mt-2">
                If you have any questions about this privacy policy, please contact us through 
                our support channels.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Privacy;
