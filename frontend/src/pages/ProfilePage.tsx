import { useState, useMemo, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUser, useGetUserInventory, useGetStoreInventory, useEquipCustomization, useUnequipCustomization, useGetActiveCustomizations, useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Header } from '../components/Header';
import { AvatarDisplay } from '../components/AvatarDisplay';
import { ProfileBanner } from '../components/ProfileBanner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { User, Coins, Calendar, Sparkles, Palette, Home, Settings, Save, Loader2, CheckCircle2, Crown, Frame, Award, Volume2, Shirt, Glasses, Zap, Star, ArrowLeft, X, Gift, Coffee, Package, Heart, MessageCircle, Megaphone, Smile, Users } from 'lucide-react';
import { toast } from 'sonner';
import type { StoreItem, UserProfile } from '../backend';
import { ItemCategory, ItemSubcategory } from '../backend';

interface ProfilePageProps {
  onNavigateBack?: () => void;
}

export function ProfilePage({ onNavigateBack }: ProfilePageProps) {
  const { identity } = useInternetIdentity();
  const { data: user, isLoading: isLoadingUser } = useGetUser();
  const { data: userProfile, isLoading: isLoadingProfile } = useGetCallerUserProfile();
  const { data: userInventory = [], isLoading: isLoadingInventory, refetch: refetchInventory } = useGetUserInventory();
  const { data: storeItems = [], isLoading: isLoadingStore } = useGetStoreInventory();
  const { data: activeCustomizations, refetch: refetchCustomizations } = useGetActiveCustomizations();
  const equipMutation = useEquipCustomization();
  const unequipMutation = useUnequipCustomization();
  const saveProfileMutation = useSaveCallerUserProfile();

  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [bio, setBio] = useState(userProfile?.bio || '');
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const principal = identity?.getPrincipal().toString() || '';
  const shortPrincipal = principal.slice(0, 12) + '...' + principal.slice(-8);

  // Update form when profile loads
  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName);
      setBio(userProfile.bio);
    }
  }, [userProfile]);

  // Refetch data when mutations complete to ensure UI is in sync
  useEffect(() => {
    if (!equipMutation.isPending && !unequipMutation.isPending) {
      refetchInventory();
      refetchCustomizations();
    }
  }, [equipMutation.isPending, unequipMutation.isPending, refetchInventory, refetchCustomizations]);

  const ownedItems = useMemo(() => {
    return userInventory
      .map(inv => {
        const item = storeItems.find(s => s.id.toString() === inv.itemId.toString());
        return item ? { ...item, isEquipped: inv.isEquipped } : null;
      })
      .filter((item): item is StoreItem & { isEquipped: boolean } => item !== null);
  }, [userInventory, storeItems]);

  const categorizedItems = useMemo(() => {
    return {
      dashboardTheme: ownedItems.filter(item => item.category === ItemCategory.dashboardTheme),
      profileFlair: ownedItems.filter(item => item.category === ItemCategory.profileFlair),
      appCustomization: ownedItems.filter(item => item.category === ItemCategory.appCustomization),
      avatarCustomization: ownedItems.filter(item => item.category === ItemCategory.avatarCustomization),
      socialCommunity: ownedItems.filter(item => item.category === ItemCategory.socialCommunity),
      hiveUpgrade: ownedItems.filter(item => item.category === ItemCategory.hiveUpgrade),
    };
  }, [ownedItems]);

  // Check if item is currently active in customizations
  const isItemActive = (itemId: bigint, category: ItemCategory): boolean => {
    if (!activeCustomizations) return false;
    
    switch (category) {
      case ItemCategory.dashboardTheme:
        return activeCustomizations.dashboardTheme?.toString() === itemId.toString();
      case ItemCategory.profileFlair:
        return activeCustomizations.profileFlair?.toString() === itemId.toString();
      case ItemCategory.appCustomization:
        return activeCustomizations.appCustomization?.toString() === itemId.toString();
      case ItemCategory.avatarCustomization:
        return activeCustomizations.avatarCustomization?.toString() === itemId.toString();
      case ItemCategory.hiveUpgrade:
        return activeCustomizations.hiveUpgrade?.toString() === itemId.toString();
      default:
        return false;
    }
  };

  const handleSaveProfile = async () => {
    if (!displayName.trim()) {
      toast.error('Display name is required');
      return;
    }

    try {
      const profileData: UserProfile = {
        displayName: displayName.trim(),
        bio: bio.trim(),
        joinDate: userProfile?.joinDate || BigInt(Date.now()),
        totalPoints: user?.totalPoints || BigInt(0),
      };

      await saveProfileMutation.mutateAsync(profileData);
      setIsEditing(false);
      toast.success('✨ Profile Updated!', {
        description: 'Your profile has been saved successfully.',
      });
    } catch (error) {
      toast.error('Failed to save profile', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  const handleEquip = async (item: StoreItem & { isEquipped: boolean }) => {
    try {
      await equipMutation.mutateAsync({ category: item.category, itemId: item.id });
      toast.success('✨ Item Equipped!', {
        description: `${item.name} is now active! Check your avatar and profile for changes.`,
        duration: 4000,
      });
    } catch (error) {
      toast.error('Action Failed', {
        description: error instanceof Error ? error.message : 'Failed to equip item',
      });
    }
  };

  const handleUnequip = async (item: StoreItem & { isEquipped: boolean }) => {
    try {
      await unequipMutation.mutateAsync(item.category);
      toast.success('Item Unequipped', {
        description: `${item.name} has been removed.`,
      });
    } catch (error) {
      toast.error('Action Failed', {
        description: error instanceof Error ? error.message : 'Failed to unequip item',
      });
    }
  };

  const handleUseConsumable = async (item: StoreItem & { isEquipped: boolean }) => {
    toast.info('Coming Soon!', {
      description: `Using ${item.name} will be available in a future update.`,
      duration: 3000,
    });
  };

  const getSubcategoryIcon = (subcategory: ItemSubcategory) => {
    switch (subcategory) {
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

  const isLoading = isLoadingUser || isLoadingProfile || isLoadingInventory || isLoadingStore;
  const isMutating = equipMutation.isPending || unequipMutation.isPending;

  const renderItemCard = (item: StoreItem & { isEquipped: boolean }) => {
    const isActive = isItemActive(item.id, item.category);
    const isConsumable = item.category === ItemCategory.socialCommunity;
    
    return (
      <div
        key={item.id.toString()}
        className={`p-4 rounded-lg border-2 transition-all duration-300 ${
          isActive
            ? 'border-primary bg-primary/5 shadow-primary-glow scale-[1.02]'
            : 'border-border hover:border-primary/50 hover:scale-[1.01]'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {getSubcategoryIcon(item.subcategory)}
              <h4 className="font-semibold text-sm truncate">{item.name}</h4>
              {isConsumable && (
                <Badge variant="secondary" className="text-xs bg-tertiary/10 border-tertiary/30">
                  Consumable
                </Badge>
              )}
              {isActive && !isConsumable && (
                <Badge variant="outline" className="text-xs bg-primary/10 border-primary/30 animate-pulse-slow">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Equipped
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
          </div>
          <div className="flex gap-1 shrink-0">
            {isConsumable ? (
              <Button
                size="sm"
                onClick={() => handleUseConsumable(item)}
                disabled={isMutating}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                {isMutating ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  'Use'
                )}
              </Button>
            ) : isActive ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleUnequip(item)}
                disabled={isMutating}
                className="hover:bg-destructive/10 hover:border-destructive/50 transition-all duration-300"
              >
                {isMutating ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <X className="h-3 w-3" />
                )}
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => handleEquip(item)}
                disabled={isMutating}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                {isMutating ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  'Equip'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10 animate-gradient">
      <Header onNavigateToHome={onNavigateBack} />
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8 animate-slide-up">
          {onNavigateBack && (
            <Button
              variant="ghost"
              onClick={onNavigateBack}
              className="mb-4 hover:bg-primary/10 transition-all duration-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 animate-pulse-slow rounded-2xl bg-primary/20 blur-lg group-hover:bg-primary/30 transition-all duration-500" />
              <img 
                src="/assets/betterbee-icon.png" 
                alt="BetterBee Logo" 
                className="relative h-12 w-12 rounded-2xl shadow-primary-glow hover:shadow-2xl hover:scale-110 transition-all duration-300"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Your Profile
              </h1>
              <p className="mt-1 text-muted-foreground">Manage your account and customizations</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Overview Card */}
          <Card className="lg:col-span-1 shadow-lg border-primary/20 hover:shadow-primary-glow transition-all duration-300 animate-slide-up overflow-hidden">
            <ProfileBanner />
            <CardHeader className="-mt-16 relative z-10">
              <div className="flex flex-col items-center gap-4">
                <AvatarDisplay size="xl" showGlow={true} />
                {isLoadingProfile ? (
                  <div className="space-y-2 w-full">
                    <Skeleton className="h-6 w-3/4 mx-auto" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ) : (
                  <div className="text-center w-full">
                    <h3 className="text-xl font-bold">{userProfile?.displayName || 'Anonymous Bee'}</h3>
                    <p className="text-xs text-muted-foreground mt-1 break-all">{shortPrincipal}</p>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Coins className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Honey Balance</span>
                  </div>
                  {isLoadingUser ? (
                    <Skeleton className="h-6 w-16" />
                  ) : (
                    <Badge className="bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30">
                      {user ? Number(user.totalPoints) : 0}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-secondary" />
                    <span className="text-sm font-medium">Member Since</span>
                  </div>
                  {isLoadingProfile ? (
                    <Skeleton className="h-6 w-24" />
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      {userProfile?.joinDate ? new Date(Number(userProfile.joinDate) / 1000000).toLocaleDateString() : 'N/A'}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-tertiary" />
                    <span className="text-sm font-medium">Items Owned</span>
                  </div>
                  {isLoadingInventory ? (
                    <Skeleton className="h-6 w-12" />
                  ) : (
                    <Badge variant="outline">{ownedItems.length}</Badge>
                  )}
                </div>

                {activeCustomizations && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        Active Customizations
                      </h4>
                      <div className="text-xs text-muted-foreground space-y-1">
                        {activeCustomizations.dashboardTheme && (
                          <div className="flex items-center gap-1">
                            <Palette className="h-3 w-3" />
                            <span>Dashboard Theme Active</span>
                          </div>
                        )}
                        {activeCustomizations.profileFlair && (
                          <div className="flex items-center gap-1">
                            <Crown className="h-3 w-3" />
                            <span>Profile Flair Active</span>
                          </div>
                        )}
                        {activeCustomizations.appCustomization && (
                          <div className="flex items-center gap-1">
                            <Settings className="h-3 w-3" />
                            <span>App Customization Active</span>
                          </div>
                        )}
                        {activeCustomizations.avatarCustomization && (
                          <div className="flex items-center gap-1">
                            <Sparkles className="h-3 w-3" />
                            <span>Avatar Customization Active</span>
                          </div>
                        )}
                        {activeCustomizations.hiveUpgrade && (
                          <div className="flex items-center gap-1">
                            <Home className="h-3 w-3" />
                            <span>Hive Upgrade Active</span>
                          </div>
                        )}
                        {!activeCustomizations.dashboardTheme && 
                         !activeCustomizations.profileFlair && 
                         !activeCustomizations.appCustomization && 
                         !activeCustomizations.avatarCustomization && 
                         !activeCustomizations.hiveUpgrade && (
                          <span className="italic">No active customizations</span>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6 animate-slide-up-delay">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile Info
                </TabsTrigger>
                <TabsTrigger value="customizations" className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Customizations
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6 animate-fade-in">
                <Card className="shadow-md border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Personal Information</CardTitle>
                      {!isEditing && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditing(true)}
                          className="hover:bg-primary/10"
                        >
                          Edit Profile
                        </Button>
                      )}
                    </div>
                    <CardDescription>Update your display name and bio</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        disabled={!isEditing}
                        placeholder="Enter your display name"
                        className="transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        disabled={!isEditing}
                        placeholder="Tell us about yourself..."
                        rows={4}
                        className="transition-all duration-200 resize-none"
                      />
                    </div>

                    {isEditing && (
                      <div className="flex gap-2 pt-2">
                        <Button
                          onClick={handleSaveProfile}
                          disabled={saveProfileMutation.isPending}
                          className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                        >
                          {saveProfileMutation.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="mr-2 h-4 w-4" />
                              Save Changes
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditing(false);
                            setDisplayName(userProfile?.displayName || '');
                            setBio(userProfile?.bio || '');
                          }}
                          disabled={saveProfileMutation.isPending}
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="customizations" className="space-y-6 mt-6 animate-fade-in">
                {isLoading ? (
                  <div className="grid gap-4">
                    {[1, 2, 3].map((i) => (
                      <Card key={i} className="animate-pulse">
                        <CardHeader>
                          <Skeleton className="h-6 w-1/3" />
                        </CardHeader>
                        <CardContent>
                          <Skeleton className="h-20 w-full" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : ownedItems.length === 0 ? (
                  <Card className="shadow-md border-primary/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="relative">
                          <div className="absolute inset-0 animate-pulse-slow rounded-lg bg-primary/20 blur-md" />
                          <img 
                            src="/assets/betterbee-icon.png" 
                            alt="BetterBee Logo" 
                            className="relative h-8 w-8 rounded-lg shadow-primary-glow"
                          />
                        </div>
                        No Items Yet
                      </CardTitle>
                      <CardDescription>Visit the Store to redeem customization items with your Honey!</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Complete habits to earn Honey, then visit the Store tab to unlock exclusive customizations for your profile, dashboard, and more!
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-6">
                    {/* Dashboard Themes */}
                    {categorizedItems.dashboardTheme.length > 0 && (
                      <Card className="shadow-md border-tertiary/20 hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Palette className="h-5 w-5 text-tertiary" />
                            Dashboard Themes
                          </CardTitle>
                          <CardDescription>Customize your dashboard appearance</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.dashboardTheme.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Profile Flair */}
                    {categorizedItems.profileFlair.length > 0 && (
                      <Card className="shadow-md border-primary/20 hover:shadow-primary-glow transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            Profile Flair
                          </CardTitle>
                          <CardDescription>Frames, banners, titles, and badges - see changes on your avatar above!</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.profileFlair.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* App Customization */}
                    {categorizedItems.appCustomization.length > 0 && (
                      <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5 text-secondary" />
                            App Customization
                          </CardTitle>
                          <CardDescription>Icons, sounds, and app-wide settings</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.appCustomization.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Avatar Customization */}
                    {categorizedItems.avatarCustomization.length > 0 && (
                      <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-secondary" />
                            Avatar Customization
                          </CardTitle>
                          <CardDescription>Hats, accessories, skins, and more - watch your avatar transform!</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.avatarCustomization.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Social & Community Items */}
                    {categorizedItems.socialCommunity.length > 0 && (
                      <Card className="shadow-md border-primary/20 hover:shadow-primary-glow transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5 text-primary" />
                            Social & Community Items
                          </CardTitle>
                          <CardDescription>Consumable items for social interactions and community engagement</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.socialCommunity.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Hive Upgrades */}
                    {categorizedItems.hiveUpgrade.length > 0 && (
                      <Card className="shadow-md border-primary/20 hover:shadow-primary-glow transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Home className="h-5 w-5 text-primary" />
                            Hive Upgrades
                          </CardTitle>
                          <CardDescription>Decorations for your hive spaces</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {categorizedItems.hiveUpgrade.map(renderItemCard)}
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
