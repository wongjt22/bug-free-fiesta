import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

// Mock data - will be replaced with API data later
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Fedora',
    price: 285,
    image: 'https://pixabay.com/get/g3191d2c3001e0973cc1e4d94e83035db3e5d59f307f13129df503710b26c71e49ec1129b2b06db824f85bc8e76273bac014a290cb78cc9e490aeed1642a0346a_1280.jpg',
    category: 'Fedoras',
    featured: true,
  },
  {
    id: '2',
    name: 'Panama Elegance',
    price: 320,
    image: 'https://pixabay.com/get/gcf0f1ef5fadd7f6a04ec1380e2d9f891a3b7e573d81f25cee7336598dc899659b9b9dc950d10a0297187ecb1700c5558a371f3695f7d8fa7aaa834bbb9dc6db2_1280.jpg',
    category: 'Panama',
  },
  {
    id: '3',
    name: 'Artisan Brim',
    price: 195,
    image: 'https://pixabay.com/get/g8fa02562530cd63195ce574503b0283de516edf1ab0776b031026fddabedded5207f36862253fa6598764156e9ea447a565ee5dc9a9ce07e96906fb82dca4f7b_1280.jpg',
    category: 'Wide Brim',
  },
  {
    id: '4',
    name: 'Heritage Collection',
    price: 425,
    image: 'https://pixabay.com/get/g58cb1fde86308875b68c41dcbf1f6498a0d220bc560193f75b26ff7c2a93a2b4ae2a5ffcd1574376c8aa8e9a8c69b0b3283f46661bf2c9d9dfb0ee3cead92daf_1280.jpg',
    category: 'Heritage',
    featured: true,
  },
];

const categories = ['All', 'Fedoras', 'Panama', 'Wide Brim', 'Heritage'];

export default function ProductGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const filteredProducts = selectedCategory === 'All' 
    ? mockProducts 
    : mockProducts.filter(product => product.category === selectedCategory);

  return (
    <section className="py-lg bg-background" id="collection">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-4">
            Curated Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each piece in our collection represents hours of skilled craftsmanship, 
            using traditional techniques passed down through generations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="px-6 py-2"
              data-testid={`button-filter-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer transition-all duration-300 hover:scale-[1.02] border-0 bg-card/50"
              data-testid={`card-product-${product.id}`}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-md">
                  {product.featured && (
                    <Badge 
                      className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground"
                      data-testid={`badge-featured-${product.id}`}
                    >
                      Featured
                    </Badge>
                  )}
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                      data-testid={`img-product-${product.id}`}
                    />
                  </div>
                </div>
                
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" data-testid={`text-category-${product.id}`}>
                      {product.category}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-heading font-medium text-foreground" data-testid={`text-name-${product.id}`}>
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-semibold text-foreground" data-testid={`text-price-${product.id}`}>
                      ${product.price}
                    </span>
                    <Button size="sm" data-testid={`button-view-${product.id}`}>
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" data-testid="button-load-more">
            Load More Pieces
          </Button>
        </div>
      </div>
    </section>
  );
}