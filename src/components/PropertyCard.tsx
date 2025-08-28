
import React, { useState } from 'react';
import { Heart, MapPin, Bed, Bath, Square, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    price: string;
    location: string;
    type: string;
    status: string;
    beds: number;
    baths: number;
    area: string;
    images: string[];
    featured?: boolean;
  };
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group property-card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-border">
      {/* Image Container */}
      <div 
        className="relative h-64 overflow-hidden"
        onMouseEnter={() => setCurrentImageIndex(1)}
        onMouseLeave={() => setCurrentImageIndex(0)}
      >
        <img 
          src={property.images[currentImageIndex] || property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Status Badge */}
        <Badge 
          className={`absolute top-4 left-4 ${
            property.status === 'For Sale' ? 'bg-primary' : 
            property.status === 'For Rent' ? 'bg-golden' : 
            'bg-green-600'
          } text-white`}
        >
          {property.status}
        </Badge>

        {/* Featured Badge */}
        {property.featured && (
          <Badge className="absolute top-4 right-16 bg-golden text-white">
            Featured
          </Badge>
        )}
        
        {/* Heart Icon */}
        <Button
          variant="ghost"
          size="sm"
          className={`absolute top-4 right-4 w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white ${
            isLiked ? 'text-red-500' : 'text-foreground'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </Button>

        {/* View Details Button */}
        <Button 
          size="sm" 
          className="absolute bottom-4 right-4 bg-white/90 text-foreground hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-4 flex space-x-1">
          {property.images.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-foreground line-clamp-2 flex-1">
            {property.title}
          </h3>
        </div>
        
        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-1" />
            <span>{property.area}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">{property.price}</span>
            {property.status === 'For Rent' && (
              <span className="text-muted-foreground text-sm ml-1">/month</span>
            )}
          </div>
          <Badge variant="outline" className="text-golden border-golden/30">
            {property.type}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
