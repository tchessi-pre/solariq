import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { Check, Crown, Zap } from 'lucide-react';

const Premium = () => {
  const { user, upgradePlan } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/connexion');
    return null;
  }

  const handleUpgrade = () => {
    upgradePlan();
    navigate('/simulateur');
  };

  const features = [
    'Simulations illimitées',
    'Rapports PDF détaillés sans limite',
    'Accès prioritaire aux installateurs',
    'Support technique prioritaire',
    'Historique complet des simulations',
    'Devis personnalisés',
    'Analyse comparative de projets',
    'Export données Excel'
  ];

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <Crown className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Passer à Premium</h1>
            <p className="text-xl text-muted-foreground">
              Débloquez tout le potentiel d'SolarIQ
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Free Plan */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Gratuit
                  {user.plan === 'free' && (
                    <Badge variant="secondary">Actuel</Badge>
                  )}
                </CardTitle>
                <CardDescription>Pour découvrir le simulateur</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-6">0 €</div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-600 mt-0.5" />
                    <span>3 simulations gratuites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-600 mt-0.5" />
                    <span>Calculs de base</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-600 mt-0.5" />
                    <span>Export PDF limité</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Premium
                  {user.plan === 'premium' && (
                    <Badge>Actuel</Badge>
                  )}
                </CardTitle>
                <CardDescription>Pour les professionnels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">29 €</div>
                <div className="text-sm text-muted-foreground mb-6">par mois</div>
                <ul className="space-y-3 mb-6">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {user.plan !== 'premium' && (
                  <Button onClick={handleUpgrade} className="w-full" size="lg">
                    <Zap className="mr-2 h-5 w-5" />
                    Passer à Premium
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">💡 Note sur le paiement</h3>
              <p className="text-sm text-muted-foreground">
                Ceci est une version démo. Dans la version complète, le paiement serait traité
                de manière sécurisée via Stripe ou un autre processeur de paiement.
                Pour activer Premium dans cette démo, cliquez simplement sur le bouton ci-dessus.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Premium;
