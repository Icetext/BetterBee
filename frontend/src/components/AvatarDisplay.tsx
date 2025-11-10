import { useMemo } from 'react';
import { useGetActiveCustomizations, useGetStoreInventory } from '../hooks/useQueries';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Sparkles } from 'lucide-react';
import { ItemCategory, ItemSubcategory } from '../backend';

interface AvatarDisplayProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showGlow?: boolean;
  className?: string;
}

export function AvatarDisplay({ size = 'md', showGlow = true, className = '' }: AvatarDisplayProps) {
  const { data: activeCustomizations } = useGetActiveCustomizations();
  const { data: storeItems = [] } = useGetStoreInventory();

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-16 w-16',
    xl: 'h-24 w-24',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  // Get equipped avatar customization items
  const equippedAvatarItems = useMemo(() => {
    if (!activeCustomizations?.avatarCustomization) return [];
    
    const avatarItemId = activeCustomizations.avatarCustomization.toString();
    return storeItems.filter(item => 
      item.id.toString() === avatarItemId && item.category === ItemCategory.avatarCustomization
    );
  }, [activeCustomizations, storeItems]);

  // Get equipped profile flair items
  const equippedFlairItems = useMemo(() => {
    if (!activeCustomizations?.profileFlair) return [];
    
    const flairItemId = activeCustomizations.profileFlair.toString();
    return storeItems.filter(item => 
      item.id.toString() === flairItemId && item.category === ItemCategory.profileFlair
    );
  }, [activeCustomizations, storeItems]);

  // Determine avatar styling based on equipped items
  const avatarStyle = useMemo(() => {
    const style: React.CSSProperties = {};
    
    // Check for stripe color customization
    const stripeColor = equippedAvatarItems.find(item => item.subcategory === ItemSubcategory.stripeColor);
    if (stripeColor) {
      style.background = 'linear-gradient(135deg, oklch(var(--primary)) 0%, oklch(var(--secondary)) 50%, oklch(var(--tertiary)) 100%)';
    }
    
    // Check for full skin
    const fullSkin = equippedAvatarItems.find(item => item.subcategory === ItemSubcategory.fullSkin);
    if (fullSkin) {
      style.background = 'linear-gradient(to bottom right, oklch(var(--secondary) / 0.3), oklch(var(--primary) / 0.3))';
    }
    
    return style;
  }, [equippedAvatarItems]);

  // Determine border styling based on profile frame
  const borderStyle = useMemo(() => {
    const profileFrame = equippedFlairItems.find(item => item.subcategory === ItemSubcategory.profileFrame);
    if (profileFrame) {
      return 'border-4 border-primary shadow-primary-glow';
    }
    return 'border-2 border-primary/30';
  }, [equippedFlairItems]);

  // Check for accessories
  const hasHat = equippedAvatarItems.some(item => item.subcategory === ItemSubcategory.hat);
  const hasFaceAccessory = equippedAvatarItems.some(item => item.subcategory === ItemSubcategory.faceAccessory);
  const hasAntenna = equippedAvatarItems.some(item => item.subcategory === ItemSubcategory.antenna);

  return (
    <div className={`relative ${className}`}>
      {showGlow && (
        <div className="absolute inset-0 animate-pulse-slow rounded-full bg-primary/20 blur-lg" />
      )}
      <Avatar 
        className={`relative ${sizeClasses[size]} ${borderStyle} transition-all duration-300`}
        style={avatarStyle}
      >
        <AvatarFallback 
          className="bg-gradient-to-br from-primary/20 to-secondary/20 text-primary font-semibold relative overflow-visible"
        >
          {/* Base avatar icon */}
          <User className={iconSizes[size]} />
          
          {/* Antenna overlay */}
          {hasAntenna && (
            <div className="absolute -top-1 left-1/2 -translate-x-1/2">
              <Sparkles className="h-3 w-3 text-secondary animate-pulse" />
            </div>
          )}
          
          {/* Hat overlay */}
          {hasHat && (
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs">
              🎩
            </div>
          )}
          
          {/* Face accessory overlay */}
          {hasFaceAccessory && (
            <div className="absolute bottom-1/3 right-1/4 text-xs">
              👓
            </div>
          )}
        </AvatarFallback>
      </Avatar>
      
      {/* Badge indicator for equipped items */}
      {(equippedAvatarItems.length > 0 || equippedFlairItems.length > 0) && (
        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-primary to-secondary border-2 border-background flex items-center justify-center">
          <Sparkles className="h-3 w-3 text-white" />
        </div>
      )}
    </div>
  );
}
