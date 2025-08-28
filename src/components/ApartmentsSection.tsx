import React from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const ApartmentsSection = () => {
  const apartments = [
    {
      id: 'a1',
      title: 'Luxury Downtown Penthouse',
      price: '$8,500',
      location: 'Manhattan, New York',
      type: 'Apartment',
      status: 'For Rent',
      beds: 3,
      baths: 2,
      area: '2,100 sq ft',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'a2',
      title: 'Modern City View Apartment',
      price: '$4,200',
      location: 'Downtown Los Angeles',
      type: 'Apartment',
      status: 'For Rent',
      beds: 2,
      baths: 2,
      area: '1,600 sq ft',
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'a3',
      title: 'Waterfront Luxury Flat',
      price: '$6,800',
      location: 'Miami Beach, Florida',
      type: 'Apartment',
      status: 'For Rent',
      beds: 2,
      baths: 2,
      area: '1,950 sq ft',
      images: [
        'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Modern Apartments
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Contemporary living spaces in the heart of the city
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {apartments.map((apartment) => (
            <div key={apartment.id} className="animate-fade-in">
              <PropertyCard property={apartment} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Apartments
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ApartmentsSection;