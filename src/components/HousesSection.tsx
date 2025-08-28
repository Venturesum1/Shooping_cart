import React from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HousesSection = () => {
  const houses = [
    {
      id: 'h1',
      title: 'Beautiful Family House',
      price: '$1,850,000',
      location: 'Suburb Hills, Texas',
      type: 'House',
      status: 'For Sale',
      beds: 4,
      baths: 3,
      area: '3,200 sq ft',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'h2',
      title: 'Charming Colonial House',
      price: '$1,450,000',
      location: 'Richmond, Virginia',
      type: 'House',
      status: 'For Sale',
      beds: 5,
      baths: 3,
      area: '2,800 sq ft',
      images: [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'h3',
      title: 'Modern Suburban Home',
      price: '$980,000',
      location: 'Phoenix, Arizona',
      type: 'House',
      status: 'For Sale',
      beds: 3,
      baths: 2,
      area: '2,200 sq ft',
      images: [
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Family Houses
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Perfect homes for growing families with spacious layouts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {houses.map((house) => (
            <div key={house.id} className="animate-fade-in">
              <PropertyCard property={house} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Houses
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HousesSection;