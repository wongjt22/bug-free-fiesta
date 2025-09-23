import { useState } from 'react';
import { Calendar, Clock, Star, CheckCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const bespokeProcess = [
  {
    step: '01',
    title: 'Personal Consultation',
    duration: '60 minutes',
    description: 'Meet with our master craftsman to discuss your vision, style preferences, and intended use. We\'ll take precise measurements and assess your unique requirements.',
    icon: <Calendar className="h-6 w-6" />,
  },
  {
    step: '02',
    title: 'Design & Material Selection',
    duration: '45 minutes',
    description: 'Choose from our premium materials including rare felts, exotic leathers, and vintage trims. We\'ll create detailed sketches and 3D renderings of your custom piece.',
    icon: <Star className="h-6 w-6" />,
  },
  {
    step: '03',
    title: 'Crafting Process',
    duration: '4-6 weeks',
    description: 'Our artisans hand-craft your hat using traditional techniques. You\'ll receive weekly progress updates and photos throughout the creation process.',
    icon: <Clock className="h-6 w-6" />,
  },
  {
    step: '04',
    title: 'Final Fitting & Delivery',
    duration: '30 minutes',
    description: 'Perfect fit guarantee with final adjustments. Your completed hat comes with a certificate of authenticity and lifetime care services.',
    icon: <CheckCircle className="h-6 w-6" />,
  },
];

const materialOptions = [
  {
    category: 'Premium Felts',
    options: [
      { name: 'Tuscan Wool Felt', origin: 'Italy', price: '+$150' },
      { name: 'Rabbit Fur Felt', origin: 'Austria', price: '+$200' },
      { name: 'Vintage Beaver Felt', origin: 'Canada', price: '+$350' },
    ],
  },
  {
    category: 'Exotic Materials',
    options: [
      { name: 'Montecristi Panama', origin: 'Ecuador', price: '+$400' },
      { name: 'Australian Akubra', origin: 'Australia', price: '+$180' },
      { name: 'Vintage Straw Weave', origin: 'Philippines', price: '+$250' },
    ],
  },
  {
    category: 'Luxury Finishes',
    options: [
      { name: 'Hand-Tooled Leather Band', origin: 'Florence', price: '+$120' },
      { name: 'Silk Grosgrain Ribbon', origin: 'Lyon', price: '+$80' },
      { name: 'Vintage Feather Accent', origin: 'Various', price: '+$95' },
    ],
  },
];

const portfolioItems = [
  {
    title: 'Midnight Fedora',
    client: 'Film Director, Los Angeles',
    description: 'Custom black beaver felt fedora with sterling silver band, created for a period film production.',
    image: 'https://pixabay.com/get/g3191d2c3001e0973cc1e4d94e83035db3e5d59f307f13129df503710b26c71e49ec1129b2b06db824f85bc8e76273bac014a290cb78cc9e490aeed1642a0346a_1280.jpg',
  },
  {
    title: 'Ecuadorian Elite',
    client: 'Ambassador, United Nations',
    description: 'Ultra-fine Montecristi panama with hand-woven diplomatic insignia band.',
    image: 'https://pixabay.com/get/gcf0f1ef5fadd7f6a04ec1380e2d9f891a3b7e573d81f25cee7336598dc899659b9b9dc950d10a0297187ecb1700c5558a371f3695f7d8fa7aaa834bbb9dc6db2_1280.jpg',
  },
  {
    title: 'Heritage Restoration',
    client: 'Private Collector, London',
    description: 'Restored 1940s trilby using original block patterns and period-accurate materials.',
    image: 'https://pixabay.com/get/g8fa02562530cd63195ce574503b0283de516edf1ab0776b031026fddabedded5207f36862253fa6598764156e9ea447a565ee5dc9a9ce07e96906fb82dca4f7b_1280.jpg',
  },
];

export default function Bespoke() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    hatType: '',
    budget: '',
    timeline: '',
    description: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - would integrate with backend later
    console.log('Bespoke consultation request:', formData);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-b from-background to-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-medium text-foreground mb-6">
              Bespoke Hat Service
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Create a one-of-a-kind masterpiece tailored exclusively for you. 
              From initial consultation to final fitting, experience the ultimate in personalized luxury.
            </p>
            <Badge variant="outline" className="text-lg px-6 py-2">
              Starting from $1,200
            </Badge>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-lg bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-medium text-foreground mb-4">
                The Bespoke Journey
              </h2>
              <p className="text-xl text-muted-foreground">
                Every custom hat follows our time-honored four-step process, ensuring perfection at every stage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {bespokeProcess.map((step) => (
                <Card key={step.step} className="text-center border-0 bg-card/50" data-testid={`card-process-${step.step}`}>
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                      {step.icon}
                    </div>
                    <Badge variant="outline" className="mb-4 font-mono" data-testid={`badge-step-${step.step}`}>
                      {step.step}
                    </Badge>
                    <h3 className="text-xl font-heading font-medium mb-2" data-testid={`text-step-title-${step.step}`}>
                      {step.title}
                    </h3>
                    <Badge variant="secondary" className="mb-4" data-testid={`text-duration-${step.step}`}>
                      {step.duration}
                    </Badge>
                    <p className="text-muted-foreground leading-relaxed" data-testid={`text-step-description-${step.step}`}>
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Materials Section */}
        <section className="py-lg bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-medium text-foreground mb-4">
                Premium Materials
              </h2>
              <p className="text-xl text-muted-foreground">
                Choose from our carefully curated selection of the world's finest hat-making materials.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {materialOptions.map((category, categoryIndex) => (
                <Card key={category.category} className="border-0 bg-card/50" data-testid={`card-material-category-${categoryIndex}`}>
                  <CardContent className="p-8">
                    <h3 className="text-xl font-heading font-medium mb-6 text-center" data-testid={`text-category-${categoryIndex}`}>
                      {category.category}
                    </h3>
                    <div className="space-y-4">
                      {category.options.map((option, optionIndex) => (
                        <div key={option.name} className="flex justify-between items-center p-4 rounded-md bg-background/50" data-testid={`option-${categoryIndex}-${optionIndex}`}>
                          <div>
                            <h4 className="font-medium" data-testid={`text-option-name-${categoryIndex}-${optionIndex}`}>
                              {option.name}
                            </h4>
                            <p className="text-sm text-muted-foreground" data-testid={`text-option-origin-${categoryIndex}-${optionIndex}`}>
                              {option.origin}
                            </p>
                          </div>
                          <Badge variant="outline" data-testid={`text-option-price-${categoryIndex}-${optionIndex}`}>
                            {option.price}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-lg bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-medium text-foreground mb-4">
                Recent Commissions
              </h2>
              <p className="text-xl text-muted-foreground">
                Explore examples of our recent bespoke creations, each telling a unique story.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {portfolioItems.map((item, index) => (
                <Card key={item.title} className="group cursor-pointer border-0 bg-card/50" data-testid={`card-portfolio-${index}`}>
                  <CardContent className="p-0">
                    <div className="product-image">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover rounded-t-md transition-transform duration-500 group-hover:scale-105"
                        data-testid={`img-portfolio-${index}`}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-heading font-medium mb-2" data-testid={`text-portfolio-title-${index}`}>
                        {item.title}
                      </h3>
                      <Badge variant="secondary" className="mb-3" data-testid={`text-portfolio-client-${index}`}>
                        {item.client}
                      </Badge>
                      <p className="text-muted-foreground" data-testid={`text-portfolio-description-${index}`}>
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Form Section */}
        <section className="py-lg bg-secondary/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-heading font-medium text-foreground mb-4">
                Request Consultation
              </h2>
              <p className="text-xl text-muted-foreground">
                Ready to begin your bespoke journey? Share your vision with us and we'll schedule your personal consultation.
              </p>
            </div>

            <Card className="border-0 bg-card/80">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Full Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email Address</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email"
                        required
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone Number</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Hat Type</label>
                      <Select value={formData.hatType} onValueChange={(value) => handleInputChange('hatType', value)}>
                        <SelectTrigger data-testid="select-hat-type">
                          <SelectValue placeholder="Select hat type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fedora">Fedora</SelectItem>
                          <SelectItem value="panama">Panama</SelectItem>
                          <SelectItem value="wide-brim">Wide Brim</SelectItem>
                          <SelectItem value="trilby">Trilby</SelectItem>
                          <SelectItem value="custom">Custom Design</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Budget Range</label>
                      <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                        <SelectTrigger data-testid="select-budget">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1200-2000">$1,200 - $2,000</SelectItem>
                          <SelectItem value="2000-3500">$2,000 - $3,500</SelectItem>
                          <SelectItem value="3500-5000">$3,500 - $5,000</SelectItem>
                          <SelectItem value="5000+">$5,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Timeline</label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger data-testid="select-timeline">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flexible">Flexible</SelectItem>
                          <SelectItem value="2-3-months">2-3 Months</SelectItem>
                          <SelectItem value="4-6-months">4-6 Months</SelectItem>
                          <SelectItem value="rush">Rush Order (6-8 weeks)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Project Description</label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Tell us about your vision, intended use, style preferences, or any special requirements..."
                      rows={4}
                      data-testid="textarea-description"
                    />
                  </div>

                  <div className="text-center">
                    <Button type="submit" size="lg" className="px-12" data-testid="button-submit-consultation">
                      Request Consultation
                    </Button>
                    <p className="text-sm text-muted-foreground mt-4">
                      We'll respond within 24 hours to schedule your personal consultation.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}