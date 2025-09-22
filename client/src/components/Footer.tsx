import { Link } from 'wouter';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerSections = [
  {
    title: 'Collection',
    links: [
      { label: 'Fedoras', href: '/collection/fedoras' },
      { label: 'Panama Hats', href: '/collection/panama' },
      { label: 'Wide Brim', href: '/collection/wide-brim' },
      { label: 'Heritage Collection', href: '/collection/heritage' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Craftsmanship', href: '/craftsmanship' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Press', href: '/press' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Size Guide', href: '/size-guide' },
      { label: 'Care Instructions', href: '/care' },
      { label: 'Returns & Exchanges', href: '/returns' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" data-testid="link-footer-home">
              <h3 className="text-2xl font-heading font-semibold mb-4">
                Artisan Hats
              </h3>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md" data-testid="text-footer-description">
              Crafting timeless elegance since 1952. Each hat is a masterpiece of traditional 
              Italian craftsmanship, designed to be treasured for generations.
            </p>
            
            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-3" />
                <span data-testid="text-address">Via dell'Artigiano 42, Florence, Italy</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Phone className="h-4 w-4 mr-3" />
                <span data-testid="text-phone">+39 055 123 4567</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Mail className="h-4 w-4 mr-3" />
                <span data-testid="text-email">info@artisanhats.com</span>
              </div>
            </div>
          </div>

          {/* Navigation Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4" data-testid={`text-section-${section.title.toLowerCase()}`}>
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      <span className="text-muted-foreground hover:text-foreground transition-colors">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-border mt-12 pt-12">
          <div className="max-w-md mx-auto text-center lg:text-left lg:mx-0">
            <h4 className="font-semibold mb-2">Subscribe to Our Newsletter</h4>
            <p className="text-muted-foreground mb-4" data-testid="text-newsletter-description">
              Be the first to know about new collections and exclusive offers.
            </p>
            <div className="flex gap-3">
              <Input 
                placeholder="Enter your email" 
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button data-testid="button-newsletter-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0" data-testid="text-copyright">
            © 2024 Artisan Hats. All rights reserved.
          </p>
          
          {/* Social Media Links */}
          <div className="flex space-x-4">
            <Button variant="ghost" size="icon" data-testid="button-social-instagram">
              <Instagram className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-social-facebook">
              <Facebook className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-social-twitter">
              <Twitter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}