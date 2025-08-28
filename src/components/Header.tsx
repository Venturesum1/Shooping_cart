
import React from 'react';
import { Heart, Search, Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <span className="font-serif font-bold text-xl text-foreground">LuxeHomes</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">Buy</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">Rent</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">Sell</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">Commercial</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Heart className="w-4 h-4 mr-2" />
              Wishlist
            </Button>
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Phone className="w-4 h-4 mr-2" />
              Contact
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              List Property
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
