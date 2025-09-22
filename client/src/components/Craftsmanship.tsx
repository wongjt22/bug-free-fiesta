import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const craftingSteps = [
  {
    step: '01',
    title: 'Material Selection',
    description: 'We source only the finest materials: Italian wool felt, Ecuadorian panama straw, and premium leather from renowned tanneries.',
    image: 'https://pixabay.com/get/g78054be72b521673dacc1def91815634d5ca28cb9a57edd7a817d88edd6b930f01b5dee03310255bfa040f08210e8aa69c47dcbb48fd77d2d2f593b6de0e377f_1280.jpg',
  },
  {
    step: '02',
    title: 'Traditional Blocking',
    description: 'Using century-old wooden blocks, our artisans shape each hat by hand, ensuring perfect form and structure.',
    image: 'https://pixabay.com/get/g4af210d944d198865f2e1fcbb1abda2b515cf037d2a0bbd71d5266b02bf301c227b765fc5da33d4f3a980da7361a1e2e81e5039015829fb33aa0314a00b2fa85_1280.jpg',
  },
  {
    step: '03',
    title: 'Finishing Details',
    description: 'Every stitch, band, and trim is applied with meticulous attention to detail, creating a piece that will last generations.',
    image: 'https://pixabay.com/get/gd747c465cd1f290178fe7cb0827e21ae3452b0316bce67f7a835afee60960acf23f10b5edd0280c8621a58b16d12dca7e3f214a8cb72fb3023b86d83a294d5d2_1280.jpg',
  },
];

const materials = [
  {
    name: 'Italian Wool Felt',
    origin: 'Tuscany, Italy',
    description: 'Luxurious felt crafted from the finest merino wool, known for its durability and elegant drape.',
  },
  {
    name: 'Ecuadorian Panama',
    origin: 'Montecristi, Ecuador',
    description: 'Authentic toquilla palm straw, hand-woven by master craftsmen using techniques dating back centuries.',
  },
  {
    name: 'Premium Leather',
    origin: 'France & Italy',
    description: 'Full-grain leather from renowned European tanneries, chosen for its suppleness and aging characteristics.',
  },
];

export default function Craftsmanship() {
  return (
    <section className="py-lg bg-secondary/30" id="craftsmanship">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-4">
            The Art of Hat Making
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every hat is a testament to traditional craftsmanship, where time-honored techniques 
            meet contemporary design to create pieces of lasting beauty and quality.
          </p>
        </div>

        {/* Crafting Process */}
        <div className="mb-20">
          <h3 className="text-2xl font-heading font-medium text-center mb-12">Our Process</h3>
          <div className="space-y-16">
            {craftingSteps.map((step, index) => (
              <div 
                key={step.step}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
              >
                <div className="flex-1">
                  <div className="flex items-center mb-6">
                    <Badge 
                      variant="outline" 
                      className="text-lg px-4 py-2 mr-4 font-mono"
                      data-testid={`badge-step-${step.step}`}
                    >
                      {step.step}
                    </Badge>
                    <h4 className="text-2xl font-heading font-medium" data-testid={`text-step-title-${step.step}`}>
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid={`text-step-description-${step.step}`}>
                    {step.description}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="product-image max-w-md mx-auto">
                    <img
                      src={step.image}
                      alt={`${step.title} process`}
                      className="w-full h-80 object-cover rounded-md"
                      data-testid={`img-step-${step.step}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Materials Section */}
        <div>
          <h3 className="text-2xl font-heading font-medium text-center mb-12">Premium Materials</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <Card 
                key={material.name} 
                className="text-center border-0 bg-card/50"
                data-testid={`card-material-${index}`}
              >
                <CardContent className="p-8">
                  <h4 className="text-xl font-heading font-medium mb-2" data-testid={`text-material-name-${index}`}>
                    {material.name}
                  </h4>
                  <Badge variant="secondary" className="mb-4" data-testid={`text-material-origin-${index}`}>
                    {material.origin}
                  </Badge>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-material-description-${index}`}>
                    {material.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}