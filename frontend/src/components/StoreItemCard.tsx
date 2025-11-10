import { useState } from 'react';
import { usePurchaseItem, useEquipCustomization, useUnequipCustomization, useGetActiveCustomizations } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Sparkles, Palette, Home, Loader2, User, Settings, Crown, Frame, Award, Volume2, Shirt, Glasses, Zap, Coins, Lock, CheckCircle2, Star, X, Gift, Coffee, Package, Heart, MessageCircle, Megaphone, Smile, Users } from 'lucide-react';
import { toast } from 'sonner';
import type { StoreItem } from '../backend';
import { ItemCategory, ItemSubcategory } from '../backend';

interface StoreItemCardProps {
  item: StoreItem;
  isOwned: boolean;
  userPoints: number;
}

export function StoreItemCard({ item, isOwned, userPoints }: StoreItemCardProps) {
  const purchaseMutation = usePurchaseItem();
  const equipMutation = useEquipCustomization();
  const unequipMutation = useUnequipCustomization();
  const { data: activeCustomizations } = useGetActiveCustomizations();
  const [isAnimating, setIsAnimating] = useState(false);

  const canAfford = userPoints >= Number(item.price);
  const isConsumable = item.category === ItemCategory.socialCommunity;

  // Check if this specific item is currently active
  const isActive = (() => {
    if (!activeCustomizations || !isOwned || isConsumable) return false;
    
    switch (item.category) {
      case ItemCategory.dashboardTheme:
        return activeCustomizations.dashboardTheme?.toString() === item.id.toString();
      case ItemCategory.profileFlair:
        return activeCustomizations.profileFlair?.toString() === item.id.toString();
      case ItemCategory.appCustomization:
        return activeCustomizations.appCustomization?.toString() === item.id.toString();
      case ItemCategory.avatarCustomization:
        return activeCustomizations.avatarCustomization?.toString() === item.id.toString();
      case ItemCategory.hiveUpgrade:
        return activeCustomizations.hiveUpgrade?.toString() === item.id.toString();
      default:
        return false;
    }
  })();

  const getCategoryIcon = () => {
    switch (item.category) {
      case ItemCategory.dashboardTheme:
        return <Palette className="h-4 w-4" />;
      case ItemCategory.profileFlair:
        return <User className="h-4 w-4" />;
      case ItemCategory.appCustomization:
        return <Settings className="h-4 w-4" />;
      case ItemCategory.avatarCustomization:
        return <Sparkles className="h-4 w-4" />;
      case ItemCategory.socialCommunity:
        return <Users className="h-4 w-4" />;
      case ItemCategory.hiveUpgrade:
        return <Home className="h-4 w-4" />;
      default:
        return <ShoppingCart className="h-4 w-4" />;
    }
  };

  const getSubcategoryIcon = () => {
    switch (item.subcategory) {
      case ItemSubcategory.colorPalette:
        return <Palette className="h-3 w-3" />;
      case ItemSubcategory.profileFrame:
        return <Frame className="h-3 w-3" />;
      case ItemSubcategory.userTitle:
        return <Crown className="h-3 w-3" />;
      case ItemSubcategory.badge:
        return <Award className="h-3 w-3" />;
      case ItemSubcategory.soundPack:
        return <Volume2 className="h-3 w-3" />;
      case ItemSubcategory.fullSkin:
      case ItemSubcategory.clothing:
        return <Shirt className="h-3 w-3" />;
      case ItemSubcategory.faceAccessory:
      case ItemSubcategory.hat:
        return <Glasses className="h-3 w-3" />;
      case ItemSubcategory.stripeColor:
        return <Zap className="h-3 w-3" />;
      case ItemSubcategory.animatedBackground:
      case ItemSubcategory.seasonalTheme:
        return <Star className="h-3 w-3" />;
      case ItemSubcategory.consumableGift:
        return <Gift className="h-3 w-3" />;
      case ItemSubcategory.pointBoost:
        return <Zap className="h-3 w-3" />;
      case ItemSubcategory.virtualCoffee:
        return <Coffee className="h-3 w-3" />;
      case ItemSubcategory.mysteryBox:
        return <Package className="h-3 w-3" />;
      case ItemSubcategory.superKudos:
        return <Heart className="h-3 w-3" />;
      case ItemSubcategory.challengeShoutout:
        return <Megaphone className="h-3 w-3" />;
      case ItemSubcategory.reactionPack:
        return <Smile className="h-3 w-3" />;
      default:
        return <Sparkles className="h-3 w-3" />;
    }
  };

  const getSubcategoryLabel = () => {
    switch (item.subcategory) {
      case ItemSubcategory.colorPalette:
        return 'Color Palette';
      case ItemSubcategory.staticBackground:
        return 'Static Background';
      case ItemSubcategory.animatedBackground:
        return 'Animated Background';
      case ItemSubcategory.seasonalTheme:
        return 'Seasonal Theme';
      case ItemSubcategory.profileFrame:
        return 'Profile Frame';
      case ItemSubcategory.profileBanner:
        return 'Profile Banner';
      case ItemSubcategory.userTitle:
        return 'User Title';
      case ItemSubcategory.badge:
        return 'Badge';
      case ItemSubcategory.customIcon:
        return 'Custom Icon';
      case ItemSubcategory.soundPack:
        return 'Sound Pack';
      case ItemSubcategory.stripeColor:
        return 'Stripe Color';
      case ItemSubcategory.fullSkin:
        return 'Full Skin';
      case ItemSubcategory.hat:
        return 'Hat';
      case ItemSubcategory.faceAccessory:
        return 'Face Accessory';
      case ItemSubcategory.antenna:
        return 'Antenna';
      case ItemSubcategory.clothing:
        return 'Clothing';
      case ItemSubcategory.handheldItem:
        return 'Handheld Item';
      case ItemSubcategory.hiveDecoration:
        return 'Hive Decoration';
      case ItemSubcategory.consumableGift:
        return 'Gift';
      case ItemSubcategory.pointBoost:
        return 'Point Boost';
      case ItemSubcategory.virtualCoffee:
        return 'Virtual Coffee';
      case ItemSubcategory.mysteryBox:
        return 'Mystery Box';
      case ItemSubcategory.superKudos:
        return 'Super Kudos';
      case ItemSubcategory.challengeShoutout:
        return 'Challenge Shout-out';
      case ItemSubcategory.reactionPack:
        return 'Reaction Pack';
      default:
        return 'Item';
    }
  };

  const getCategoryColor = () => {
    switch (item.category) {
      case ItemCategory.dashboardTheme:
        return 'text-tertiary';
      case ItemCategory.profileFlair:
        return 'text-primary';
      case ItemCategory.appCustomization:
        return 'text-secondary';
      case ItemCategory.avatarCustomization:
        return 'text-secondary';
      case ItemCategory.socialCommunity:
        return 'text-primary';
      case ItemCategory.hiveUpgrade:
        return 'text-primary';
      default:
        return 'text-primary';
    }
  };

  const getCategoryBorder = () => {
    switch (item.category) {
      case ItemCategory.dashboardTheme:
        return 'border-tertiary/30 hover:border-tertiary/50';
      case ItemCategory.profileFlair:
        return 'border-primary/30 hover:border-primary/50 hover:shadow-primary-glow';
      case ItemCategory.appCustomization:
        return 'border-secondary/30 hover:border-secondary/50 hover:shadow-secondary-glow';
      case ItemCategory.avatarCustomization:
        return 'border-secondary/30 hover:border-secondary/50 hover:shadow-secondary-glow';
      case ItemCategory.socialCommunity:
        return 'border-primary/30 hover:border-primary/50 hover:shadow-primary-glow';
      case ItemCategory.hiveUpgrade:
        return 'border-primary/30 hover:border-primary/50 hover:shadow-primary-glow';
      default:
        return 'border-primary/30 hover:border-primary/50';
    }
  };

  const handlePurchase = async () => {
    if (!canAfford) {
      toast.error('Insufficient Honey', {
        description: `You need ${Number(item.price) - userPoints} more Honey to redeem this item.`,
      });
      return;
    }

    try {
      await purchaseMutation.mutateAsync(item.id);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1000);
      
      if (isConsumable) {
        toast.success('🎉 Item Redeemed!', {
          description: `You've redeemed ${item.name}! This consumable item is ready to use.`,
          duration: 4000,
        });
      } else {
        toast.success('🎉 Redeemed Successfully!', {
          description: `You've redeemed ${item.name}! Visit your Profile to equip it.`,
          duration: 4000,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to redeem item';
      if (errorMessage.includes('already purchased') && !isConsumable) {
        toast.error('Already Owned', {
          description: 'You already own this item!',
        });
      } else {
        toast.error('Redemption Failed', {
          description: errorMessage,
        });
      }
    }
  };

  const handleEquip = async () => {
    try {
      await equipMutation.mutateAsync({ category: item.category, itemId: item.id });
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1000);
      toast.success('✨ Item Equipped!', {
        description: `${item.name} is now active! Check your profile and avatar.`,
        duration: 3000,
      });
    } catch (error) {
      toast.error('Action Failed', {
        description: error instanceof Error ? error.message : 'Failed to equip item',
      });
    }
  };

  const handleUnequip = async () => {
    try {
      await unequipMutation.mutateAsync(item.category);
      toast.success('Item Unequipped', {
        description: `${item.name} has been removed.`,
        duration: 2000,
      });
    } catch (error) {
      toast.error('Action Failed', {
        description: error instanceof Error ? error.message : 'Failed to unequip item',
      });
    }
  };

  const handleUseConsumable = async () => {
    toast.info('Coming Soon!', {
      description: `Using ${item.name} will be available in a future update.`,
      duration: 3000,
    });
  };

  const isPending = purchaseMutation.isPending || equipMutation.isPending || unequipMutation.isPending;

  return (
    <Card 
      className={`shadow-md ${getCategoryBorder()} hover:scale-[1.02] transition-all duration-300 ${isAnimating ? 'animate-celebration' : ''} ${isActive ? 'ring-2 ring-primary shadow-primary-glow' : ''} flex flex-col h-full`}
    >
      <CardHeader className="flex-shrink-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="flex items-center gap-2 flex-wrap text-base sm:text-lg">
              <span className={getCategoryColor()}>{getCategoryIcon()}</span>
              <span className="truncate">{item.name}</span>
            </CardTitle>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant="outline" className="text-xs flex items-center gap-1">
                {getSubcategoryIcon()}
                <span className="truncate">{getSubcategoryLabel()}</span>
              </Badge>
              {isConsumable && (
                <Badge variant="secondary" className="text-xs bg-tertiary/10 border-tertiary/30">
                  Consumable
                </Badge>
              )}
            </div>
            <CardDescription className="mt-2 text-xs sm:text-sm line-clamp-2">{item.description}</CardDescription>
          </div>
          {isOwned && !isConsumable && (
            <Badge 
              variant={isActive ? "default" : "secondary"}
              className={`shrink-0 text-xs ${isActive ? 'bg-gradient-to-r from-primary to-secondary animate-pulse-slow' : ''}`}
            >
              {isActive ? (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Equipped
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Owned
                </>
              )}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-primary animate-pulse-slow" />
            <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {Number(item.price)}
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground font-medium">Honey</span>
          </div>
          {!isOwned && (
            <Badge 
              variant={canAfford ? "secondary" : "destructive"} 
              className="text-xs"
            >
              {canAfford ? (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Can Redeem
                </>
              ) : (
                <>
                  <Lock className="h-3 w-3 mr-1" />
                  Need {Number(item.price) - userPoints} more
                </>
              )}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-shrink-0">
        {isConsumable ? (
          // Consumable items can be purchased multiple times
          isOwned ? (
            <div className="flex gap-2 w-full">
              <Button
                onClick={handleUseConsumable}
                disabled={isPending}
                className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 hover:scale-105 hover:shadow-primary-glow"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Using...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Use Now
                  </>
                )}
              </Button>
              <Button
                onClick={handlePurchase}
                disabled={!canAfford || isPending || !item.isAvailable}
                variant="outline"
                className="hover:bg-primary/10 transition-all duration-300"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Coins className="mr-2 h-4 w-4" />
                    Buy More
                  </>
                )}
              </Button>
            </div>
          ) : (
            <Button
              onClick={handlePurchase}
              disabled={!canAfford || isPending || !item.isAvailable}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 disabled:from-muted disabled:to-muted transition-all duration-300 hover:scale-105 hover:shadow-primary-glow disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redeeming...
                </>
              ) : !item.isAvailable ? (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Unavailable
                </>
              ) : !canAfford ? (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Insufficient Honey
                </>
              ) : (
                <>
                  <Coins className="mr-2 h-4 w-4" />
                  Redeem Now
                </>
              )}
            </Button>
          )
        ) : (
          // Non-consumable items (permanent customizations)
          isOwned ? (
            <div className="flex gap-2 w-full">
              {isActive ? (
                <>
                  <Button
                    disabled
                    variant="outline"
                    className="flex-1 cursor-not-allowed bg-primary/5 border-primary/30"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Equipped
                  </Button>
                  <Button
                    onClick={handleUnequip}
                    disabled={isPending}
                    variant="outline"
                    className="hover:bg-destructive/10 hover:border-destructive/50 transition-all duration-300"
                  >
                    {isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleEquip}
                  disabled={isPending}
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 hover:scale-105 hover:shadow-primary-glow"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Equipping...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Equip Now
                    </>
                  )}
                </Button>
              )}
            </div>
          ) : (
            <Button
              onClick={handlePurchase}
              disabled={!canAfford || isPending || !item.isAvailable}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 disabled:from-muted disabled:to-muted transition-all duration-300 hover:scale-105 hover:shadow-primary-glow disabled:hover:scale-100 disabled:hover:shadow-none"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redeeming...
                </>
              ) : !item.isAvailable ? (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Unavailable
                </>
              ) : !canAfford ? (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Insufficient Honey
                </>
              ) : (
                <>
                  <Coins className="mr-2 h-4 w-4" />
                  Redeem Now
                </>
              )}
            </Button>
          )
        )}
      </CardFooter>
    </Card>
  );
}
