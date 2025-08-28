import React from 'react';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CommercialSection = () => {
  const commercial = [
    {
      id: 'c1',
      title: 'Prime Office Space',
      price: '$12,000',
      location: 'Financial District, NYC',
      type: 'Commercial',
      status: 'For Rent',
      beds: 0,
      baths: 2,
      area: '4,500 sq ft',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'c2',
      title: 'Modern Retail Space',
      price: '$8,500',
      location: 'Shopping District, LA',
      type: 'Commercial',
      status: 'For Rent',
      beds: 0,
      baths: 1,
      area: '2,800 sq ft',
      images: [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    },
    {
      id: 'c3',
      title: 'Corporate Headquarters',
      price: '$25,000',
      location: 'Business Park, Chicago',
      type: 'Commercial',
      status: 'For Rent',
      beds: 0,
      baths: 4,
      area: '8,200 sq ft',
      images: [
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1575517111478-7f6afd0973db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]
    }
  ];

  return (
    <section className="py-20 bg-muted/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Commercial Spaces
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Prime business locations for your growing enterprise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {commercial.map((space) => (
            <div key={space.id} className="animate-fade-in">
              <PropertyCard property={space} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Commercial Spaces
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CommercialSection;