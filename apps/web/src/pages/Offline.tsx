import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WifiOff, RefreshCw } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

const Offline = () => {
  const { t } = useLanguage();
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <WifiOff className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">{t.offline.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.offline.description}
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>{t.offline.title}</CardTitle>
              <CardDescription>
                {t.offline.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Button
                onClick={handleRetry}
                className="w-full"
                variant="hero"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                {t.offline.retry}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Offline;
