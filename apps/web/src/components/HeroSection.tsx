
import { Sun, Zap, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-solar.jpg";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./ui/button";


const HeroSection = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Panneaux solaires en Afrique" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sun className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">{t.home.hero.subtitle}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            {t.home.hero.title}
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl">
            {t.home.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              asChild
              variant="hero" 
              size="lg" 
              className="group"
            >
              <Link to={user ? "/simulateur" : "/connexion"}>
                {t.home.hero.cta}
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/a-propos">
                {t.nav.about}
              </Link>
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <FeatureCard 
              icon={<Sun className="w-6 h-6" />}
              title={t.home.stats.free}
              description={t.home.hero.description}
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6" />}
              title={t.home.stats.offline}
              description={t.pwa.installDesc}
            />
            <FeatureCard 
              icon={<TrendingUp className="w-6 h-6" />}
              title={t.home.stats.savings}
              description={t.results.roi}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) => (
  <div className="flex gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default HeroSection;
