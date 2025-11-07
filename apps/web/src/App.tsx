import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '@/hooks/useLanguage';
import { AuthProvider } from '@/hooks/useAuth';
import Index from './pages/Index';
import Simulateur from './pages/Simulateur';
import Resultats from './pages/Resultats';
import Historique from './pages/Historique';
import APropos from './pages/APropos';
import Contact from './pages/Contact';
import Offline from './pages/Offline';
import NotFound from './pages/NotFound';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import MotDePasseOublie from './pages/MotDePasseOublie';
import Premium from './pages/Premium';
import Installateurs from './pages/Installateurs';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import OfflineIndicator from './components/OfflineIndicator';

const queryClient = new QueryClient();

const App = () => (
	<QueryClientProvider client={queryClient}>
		<LanguageProvider>
			<BrowserRouter>
				<AuthProvider>
					<TooltipProvider>
						<Toaster />
						<Sonner />
						<OfflineIndicator />
						<PWAInstallPrompt />
						<Routes>
							<Route path='/' element={<Index />} />
							<Route path='/simulateur' element={<Simulateur />} />
							<Route path='/resultats' element={<Resultats />} />
							<Route path='/historique' element={<Historique />} />
							<Route path='/a-propos' element={<APropos />} />
							<Route path='/contact' element={<Contact />} />
							<Route path='/connexion' element={<Connexion />} />
							<Route path='/inscription' element={<Inscription />} />
							<Route
								path='/mot-de-passe-oublie'
								element={<MotDePasseOublie />}
							/>
							<Route path='/premium' element={<Premium />} />
							<Route path='/installateurs' element={<Installateurs />} />
							<Route path='/offline' element={<Offline />} />
							<Route path='*' element={<NotFound />} />
						</Routes>
					</TooltipProvider>
				</AuthProvider>
			</BrowserRouter>
		</LanguageProvider>
	</QueryClientProvider>
);

export default App;
