
import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const HeroSection = () => {
  const [searchType, setSearchType] = useState('buy');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 115, 232, 0.7), rgba(26, 115, 232, 0.4)), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')`
        }}
      />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-golden/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-fade-in">
            Find Your
            <span className="text-golden block">Dream Home</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 animate-slide-in">
            Discover luxury properties, from stunning villas to modern apartments, 
            all in the world's most desirable locations.
          </p>

          {/* Search Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl animate-fade-in max-w-5xl mx-auto">
            {/* Search Type Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 justify-center">
              {[
                { id: 'buy', label: 'Buy', icon: Home },
                { id: 'rent', label: 'Rent', icon: Calendar },
                { id: 'sell', label: 'Sell', icon: DollarSign }
              ].map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant={searchType === id ? "default" : "outline"}
                  onClick={() => setSearchType(id)}
                  className={`flex items-center space-x-2 ${searchType === id ? 'bg-primary text-white' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </Button>
              ))}
            </div>

            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="City, neighborhood..." className="pl-10 h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Property Type</label>
                <Select>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Price Range</label>
                <Select>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Any price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-500k">$0 - $500K</SelectItem>
                    <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                    <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                    <SelectItem value="2m+">$2M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button size="lg" className="h-12 bg-primary hover:bg-primary/90 text-white font-semibold">
                <Search className="w-5 h-5 mr-2" />
                Search Properties
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
