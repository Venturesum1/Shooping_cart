
import React from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedProperties = () => {
  const properties = [
    {
      id: '1',
      title: 'Luxury Modern Villa with Ocean View',
      price: '$2,850,000',
      location: 'Malibu, California',
      type: 'Villa',
      status: 'For Sale',
      beds: 4,
      baths: 3,
      area: '3,200 sq ft',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: '2',
      title: 'Contemporary Downtown Apartment',
      price: '$5,500',
      location: 'Manhattan, New York',
      type: 'Apartment',
      status: 'For Rent',
      beds: 2,
      baths: 2,
      area: '1,800 sq ft',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: '3',
      title: 'Elegant Family House with Garden',
      price: '$1,250,000',
      location: 'Beverly Hills, California',
      type: 'House',
      status: 'For Sale',
      beds: 5,
      baths: 4,
      area: '4,100 sq ft',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: '4',
      title: 'Charming Heritage Bungalow',
      price: '$850,000',
      location: 'Charleston, South Carolina',
      type: 'Bungalow',
      status: 'For Sale',
      beds: 3,
      baths: 2,
      area: '2,400 sq ft',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="py-20 bg-luxury-gray/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked exceptional properties from our exclusive collection
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {properties.map((property) => (
            <div key={property.id} className="animate-fade-in">
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
