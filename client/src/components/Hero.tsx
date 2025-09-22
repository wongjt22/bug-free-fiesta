import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-heading font-medium text-foreground mb-6 tracking-tight leading-tight">
            Timeless Elegance,
            <br />
            <span className="text-muted-foreground">Handcrafted Perfection</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover our exclusive collection of premium hats, meticulously crafted by skilled artisans using only the finest materials sourced from around the world.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="px-8 py-4 text-lg font-medium"
              data-testid="button-explore-collection"
            >
              Explore Collection
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-4 text-lg font-medium"
              data-testid="button-our-story"
            >
              Our Story
            </Button>
          </div>
        </div>
        
        {/* Featured Product Preview */}
        <div className="mt-16 md:mt-24">
          <div className="relative max-w-md mx-auto">
            <div className="product-image">
              <img
                src="https://pixabay.com/get/g3191d2c3001e0973cc1e4d94e83035db3e5d59f307f13129df503710b26c71e49ec1129b2b06db824f85bc8e76273bac014a290cb78cc9e490aeed1642a0346a_1280.jpg"
                alt="Premium fedora hat showcasing elegant craftsmanship"
                className="w-full h-auto rounded-md"
                data-testid="img-hero-featured-hat"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-md" />
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}