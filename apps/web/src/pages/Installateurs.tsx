import { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Mail, MessageCircle, Phone, MapPin } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { AFRICAN_REGIONS } from '@/lib/solarCalculations';

const Installateurs = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [message, setMessage] = useState('');

  if (!user) {
    navigate('/connexion');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = encodeURIComponent(
      `Bonjour, je souhaite être mis en relation avec un installateur solaire.\n\n` +
      `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nRégion: ${region}\n\nMessage:\n${message}`
    );

    const whatsappUrl = `https://wa.me/22890000000?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');

    toast({
      title: "Demande envoyée !",
      description: "Un installateur vous contactera sous 24-48h."
    });
  };

  const handleEmailContact = () => {
    const mailtoLink = `mailto:installateurs@SolarIQ.com?subject=Demande de mise en relation&body=Nom: ${name}%0AEmail: ${email}%0ATéléphone: ${phone}%0ARégion: ${region}%0A%0AMessage:%0A${message}`;
    window.location.href = mailtoLink;
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <Phone className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Contactez un installateur</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Notre réseau d'installateurs certifiés est prêt à concrétiser votre projet solaire
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Pourquoi nous contacter ?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Installateurs locaux</div>
                    <div className="text-sm text-muted-foreground">
                      Partenaires certifiés dans toute l'Afrique
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Devis gratuit</div>
                    <div className="text-sm text-muted-foreground">
                      Estimation détaillée sous 48h
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Accompagnement</div>
                    <div className="text-sm text-muted-foreground">
                      Du projet à l'installation complète
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Formulaire de contact</CardTitle>
                <CardDescription>
                  Remplissez ce formulaire pour être contacté par un installateur
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet *</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+228 90 00 00 00"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">Région *</Label>
                    <Select value={region} onValueChange={setRegion} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre région" />
                      </SelectTrigger>
                      <SelectContent>
                        {AFRICAN_REGIONS.map((r) => (
                          <SelectItem key={r.name} value={r.name}>
                            {r.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Décrivez votre projet</Label>
                    <Textarea
                      id="message"
                      placeholder="Décrivez brièvement votre projet solaire..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button type="submit" className="flex-1">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp
                    </Button>
                    <Button type="button" variant="outline" onClick={handleEmailContact}>
                      <Mail className="mr-2 h-4 w-4" />
                      Email
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">📞 Besoin d'aide immédiate ?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Notre équipe est disponible du lundi au vendredi, de 8h à 18h (GMT).
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" size="sm">
                  <Phone className="mr-2 h-4 w-4" />
                  +228 90 00 00 00
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="mr-2 h-4 w-4" />
                  contact@SolarIQ.com
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Installateurs;
