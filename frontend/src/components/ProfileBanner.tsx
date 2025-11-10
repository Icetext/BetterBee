import { useMemo } from 'react';
import { useGetActiveCustomizations, useGetStoreInventory } from '../hooks/useQueries';
import { ItemCategory, ItemSubcategory } from '../backend';

interface ProfileBannerProps {
  className?: string;
}

export function ProfileBanner({ className = '' }: ProfileBannerProps) {
  const { data: activeCustomizations } = useGetActiveCustomizations();
  const { data: storeItems = [] } = useGetStoreInventory();

  // Get equipped profile flair items
  const equippedFlairItems = useMemo(() => {
    if (!activeCustomizations?.profileFlair) return [];
    
    const flairItemId = activeCustomizations.profileFlair.toString();
    return storeItems.filter(item => 
      item.id.toString() === flairItemId && item.category === ItemCategory.profileFlair
    );
  }, [activeCustomizations, storeItems]);

  // Check for profile banner
  const profileBanner = equippedFlairItems.find(item => item.subcategory === ItemSubcategory.profileBanner);
  
  // Check for animated background
  const animatedBg = equippedFlairItems.find(item => item.subcategory === ItemSubcategory.animatedBackground);
  
  // Check for static background
  const staticBg = equippedFlairItems.find(item => item.subcategory === ItemSubcategory.staticBackground);

  // Determine background style
  const backgroundStyle = useMemo(() => {
    if (profileBanner) {
      return 'bg-gradient-to-r from-primary via-secondary to-tertiary animate-gradient';
    }
    if (animatedBg) {
      return 'bg-gradient-to-br from-primary/30 via-secondary/20 to-tertiary/30 animate-gradient';
    }
    if (staticBg) {
      return 'bg-gradient-to-r from-primary/20 to-secondary/20';
    }
    return 'bg-gradient-to-r from-primary/10 to-secondary/10';
  }, [profileBanner, animatedBg, staticBg]);

  return (
    <div className={`h-32 w-full rounded-t-lg ${backgroundStyle} transition-all duration-500 ${className}`}>
      {/* Optional decorative elements */}
      {profileBanner && (
        <div className="h-full w-full flex items-center justify-center">
          <div className="text-white/20 text-6xl font-bold">✨</div>
        </div>
      )}
    </div>
  );
}
