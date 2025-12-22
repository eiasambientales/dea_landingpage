import { MapPin } from 'lucide-react';
import type { FC } from 'react';

const Header: FC = () => {
  return (
    <header className="bg-background border-b border-border shadow-sm z-10 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <MapPin className="text-primary h-8 w-8" />
            <h1 className="text-2xl font-bold text-foreground font-headline">
              GeoCanvas
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
