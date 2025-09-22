import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const milestones = [
  {
    year: '1952',
    title: 'Foundation',
    description: 'Founded by master craftsman Giovanni Artisan in Florence, Italy, with a vision to preserve traditional hat-making techniques.',
  },
  {
    year: '1978',
    title: 'International Recognition',
    description: 'Our hats gain recognition among European nobility and fashion houses, establishing our reputation for excellence.',
  },
  {
    year: '1995',
    title: 'Global Expansion',
    description: 'Opening our first international atelier, bringing Italian craftsmanship to discerning customers worldwide.',
  },
  {
    year: '2010',
    title: 'Heritage Collection',
    description: 'Launch of our Heritage Collection, featuring restored vintage designs using original 20th-century patterns.',
  },
  {
    year: '2024',
    title: 'Sustainable Luxury',
    description: 'Pioneering sustainable practices while maintaining uncompromising quality and traditional craftsmanship.',
  },
];

const values = [
  {
    title: 'Artisan Heritage',
    description: 'Every hat is crafted by skilled artisans who have mastered techniques passed down through generations.',
    icon: '🎨',
  },
  {
    title: 'Sustainable Luxury',
    description: 'We believe luxury should not compromise our planet. All materials are ethically sourced and sustainable.',
    icon: '🌱',
  },
  {
    title: 'Timeless Quality',
    description: 'Our hats are built to last decades, designed to become treasured pieces that improve with age.',
    icon: '⏰',
  },
];

export default function BrandStory() {
  return (
    <section className="py-lg bg-background" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-medium text-foreground mb-4">
            Our Legacy
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From a small workshop in Florence to an international symbol of luxury craftsmanship, 
            our story is one of passion, tradition, and unwavering commitment to excellence.
          </p>
        </div>

        {/* Brand Story */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid="text-brand-story">
              Founded in 1952 by master craftsman Giovanni Artisan, our atelier began with a simple belief: 
              that a hat is more than an accessory—it's an expression of one's character, a piece of wearable art 
              that tells a story. Today, we continue this legacy, combining traditional Italian craftsmanship 
              with contemporary design to create hats that are both timeless and thoroughly modern.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-philosophy">
              Our philosophy remains unchanged: every hat that leaves our workshop must be perfect. 
              This commitment to excellence has made us the choice of discerning customers who appreciate 
              the finest things in life and understand that true luxury lies in the details.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-heading font-medium text-center mb-12">Our Journey</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-0.5 h-full w-0.5 bg-border hidden lg:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1">
                    <Card className="border-0 bg-card/50" data-testid={`card-milestone-${milestone.year}`}>
                      <CardContent className="p-6">
                        <Badge 
                          variant="outline" 
                          className="mb-3 font-mono"
                          data-testid={`text-year-${milestone.year}`}
                        >
                          {milestone.year}
                        </Badge>
                        <h4 className="text-xl font-heading font-medium mb-3" data-testid={`text-milestone-title-${milestone.year}`}>
                          {milestone.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed" data-testid={`text-milestone-description-${milestone.year}`}>
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex w-4 h-4 bg-primary rounded-full border-4 border-background z-10" />
                  
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl font-heading font-medium text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card 
                key={value.title} 
                className="text-center border-0 bg-card/50"
                data-testid={`card-value-${index}`}
              >
                <CardContent className="p-8">
                  <div className="text-4xl mb-4" data-testid={`icon-value-${index}`}>
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-heading font-medium mb-3" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-value-description-${index}`}>
                    {value.description}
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