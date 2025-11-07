import { useNavigate } from 'react-router-dom';
import { CheckCircle, Zap, Shield, Users } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../components/ui/card';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';
import Layout from '@/components/Layout';

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: <Zap className='h-8 w-8 text-primary' />,
      title: 'Simulations professionnelles',
      description: 'Calculs précis basés sur PVGIS et inspirés de PVsyst',
    },
    {
      icon: <Shield className='h-8 w-8 text-primary' />,
      title: 'Devis PDF automatiques',
      description: 'Rapports détaillés prêts à présenter',
    },
    {
      icon: <Users className='h-8 w-8 text-primary' />,
      title: "Réseau d'installateurs",
      description: 'Mise en relation avec des professionnels certifiés',
    },
  ];

  return (
    <Layout>
      <HeroSection />

      {/* Features Section */}
      <section className='py-20 bg-background'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl font-bold mb-4'>
              Pourquoi SolarIQ ?
            </h2>
            <p className='text-muted-foreground max-w-2xl mx-auto'>
              La plateforme complète pour votre transition énergétique en
              Afrique
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8 mb-12'>
            {features.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className='mb-4'>{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* CTA */}
          {!user && (
            <div className='text-center'>
              <Card className='max-w-2xl mx-auto bg-gradient-solar'>
                <CardContent className='pt-6'>
                  <h3 className='text-2xl font-bold mb-4 text-white'>
                    Commencez votre projet solaire aujourd'hui
                  </h3>
                  <p className='text-white/90 mb-6'>
                    3 simulations gratuites • Pas de carte bancaire requise
                  </p>
                  <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                    <Button
                      size='lg'
                      variant='secondary'
                      onClick={() => navigate('/inscription')}
                      className='w-full sm:w-auto'
                    >
                      Créer un compte gratuit
                    </Button>
                    <Button
                      size='lg'
                      variant='outline'
                      className='bg-white text-primary hover:bg-white/90 w-full sm:w-auto'
                      onClick={() => navigate('/simulateur')}
                    >
                      Voir le simulateur
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
