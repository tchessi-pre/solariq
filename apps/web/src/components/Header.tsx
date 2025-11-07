import { useState } from "react";
import { Sun, Menu, X, LogOut, User, Crown } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useLanguage } from "../hooks/useLanguage";
import LanguageSwitcher from "./LanguageSwitcher";
import { NavLink } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";


const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const navItems = [
    { title: t.nav.home, path: "/" },
    { title: t.nav.simulator, path: "/simulateur" },
    { title: t.nav.history, path: "/historique" },
    { title: t.nav.about, path: "/a-propos" },
    { title: t.nav.contact, path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Sun className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold bg-gradient-solar bg-clip-text text-transparent">
              SolarIQ
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-primary ${isActive ? "text-primary" : "text-muted-foreground"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}
            <LanguageSwitcher />
            {user ? (
              <div className="flex items-center gap-3">
                <NavLink to="/premium">
                  <Badge variant={user.plan === 'premium' ? 'default' : 'outline'} className="cursor-pointer">
                    {user.plan === 'premium' ? (
                      <><Crown className="h-3 w-3 mr-1" /> Premium</>
                    ) : (
                      'Gratuit'
                    )}
                  </Badge>
                </NavLink>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Déconnexion
                </Button>
              </div>
            ) : (
              <NavLink to="/connexion">
                <Button size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Connexion
                </Button>
              </NavLink>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              ))}
              <div className="px-4 py-2">
                <LanguageSwitcher />
              </div>
              {user ? (
                <>
                  <NavLink
                    to="/premium"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2"
                  >
                    <Badge variant={user.plan === 'premium' ? 'default' : 'outline'}>
                      {user.plan === 'premium' ? (
                        <><Crown className="h-3 w-3 mr-1" /> Premium</>
                      ) : (
                        'Gratuit'
                      )}
                    </Badge>
                  </NavLink>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="mx-4"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Déconnexion
                  </Button>
                </>
              ) : (
                <NavLink to="/connexion" onClick={() => setMobileMenuOpen(false)} className="px-4">
                  <Button size="sm" className="w-full">
                    <User className="h-4 w-4 mr-2" />
                    Connexion
                  </Button>
                </NavLink>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
