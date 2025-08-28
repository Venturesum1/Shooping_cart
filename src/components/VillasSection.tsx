import React from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const VillasSection = () => {
  const villas = [
    {
      id: 'v1',
      title: 'Luxury Ocean View Villa',
      price: '$4,850,000',
      location: 'Malibu, California',
      type: 'Villa',
      status: 'For Sale',
      beds: 6,
      baths: 5,
      area: '5,200 sq ft',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'v2',
      title: 'Modern Mediterranean Villa',
      price: '$3,200,000',
      location: 'Beverly Hills, California',
      type: 'Villa',
      status: 'For Sale',
      beds: 5,
      baths: 4,
      area: '4,800 sq ft',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'v3',
      title: 'Hillside Luxury Villa',
      price: '$2,950,000',
      location: 'Hollywood Hills, California',
      type: 'Villa',
      status: 'For Sale',
      beds: 4,
      baths: 4,
      area: '3,900 sq ft',
      images: [
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Luxury Villas
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover exclusive villas with stunning views and premium amenities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {villas.map((villa) => (
            <div key={villa.id} className="animate-fade-in">
              <PropertyCard property={villa} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Villas
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VillasSection;