import { useState, useMemo } from 'react';
import { useGetStoreInventory, useGetUserInventory, useGetUser } from '../hooks/useQueries';
import { StoreItemCard } from './StoreItemCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Sparkles, Palette, Home, Trophy, User, Settings, Coins, Gift, Users } from 'lucide-react';
import type { StoreItem } from '../backend';
import { ItemCategory } from '../backend';

export function StoreSection() {
  const { data: storeItems = [], isLoading: isLoadingStore } = useGetStoreInventory();
  const { data: userInventory = [], isLoading: isLoadingInventory } = useGetUserInventory();
  const { data: user, isLoading: isLoadingUser } = useGetUser();
  const [categoryFilter, setCategoryFilter] = useState<'all' | ItemCategory>('all');

  const ownedItemIds = useMemo(() => {
    return new Set(userInventory.map(item => item.itemId.toString()));
  }, [userInventory]);

  const filteredItems = useMemo(() => {
    if (categoryFilter === 'all') return storeItems;
    return storeItems.filter(item => item.category === categoryFilter);
  }, [storeItems, categoryFilter]);

  const categoryCounts = useMemo(() => {
    return {
      dashboardTheme: storeItems.filter(item => item.category === ItemCategory.dashboardTheme).length,
      profileFlair: storeItems.filter(item => item.category === ItemCategory.profileFlair).length,
      appCustomization: storeItems.filter(item => item.category === ItemCategory.appCustomization).length,
      avatarCustomization: storeItems.filter(item => item.category === ItemCategory.avatarCustomization).length,
      socialCommunity: storeItems.filter(item => item.category === ItemCategory.socialCommunity).length,
      hiveUpgrade: storeItems.filter(item => item.category === ItemCategory.hiveUpgrade).length,
    };
  }, [storeItems]);

  const isLoading = isLoadingStore || isLoadingInventory || isLoadingUser;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
              Honey Store
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">Redeem your earned Honey for exclusive customizations</p>
          </div>
        </div>
        
        {/* Prominent Points Display */}
        <Card className="bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5 border-primary/30 shadow-lg hover:shadow-primary-glow transition-all duration-300">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse-slow rounded-full bg-primary/30 blur-md" />
                  <div className="relative bg-gradient-to-br from-primary to-secondary p-3 rounded-full">
                    <Coins className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium">Your Honey Balance</p>
                  {isLoadingUser ? (
                    <Skeleton className="h-8 w-24 mt-1" />
                  ) : (
                    <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-count-up">
                      {user ? Number(user.totalPoints) : 0}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-center sm:items-end gap-1 text-center sm:text-right">
                <Badge 
                  variant="secondary" 
                  className="bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30 text-xs sm:text-sm px-3 py-1"
                >
                  <Trophy className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Earn 10 Honey per habit completed
                </Badge>
                <p className="text-xs text-muted-foreground">Complete habits to earn more Honey</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as 'all' | ItemCategory)} className="w-full">
        <div className="overflow-x-auto pb-2">
          <TabsList className="inline-flex w-full min-w-max sm:w-full sm:min-w-0 sm:grid sm:grid-cols-7 gap-1">
            <TabsTrigger 
              value="all" 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-secondary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>All Items</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.dashboardTheme} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-tertiary/20 data-[state=active]:to-secondary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Palette className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Themes</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.dashboardTheme})</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.profileFlair} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-tertiary/20 transition-all duration-300 whitespace-nowrap"
            >
              <User className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Profile</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.profileFlair})</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.appCustomization} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary/20 data-[state=active]:to-primary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Settings className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>App</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.appCustomization})</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.avatarCustomization} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary/20 data-[state=active]:to-primary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Avatar</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.avatarCustomization})</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.socialCommunity} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-secondary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Users className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Social</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.socialCommunity})</span>
            </TabsTrigger>
            <TabsTrigger 
              value={ItemCategory.hiveUpgrade} 
              className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-3 sm:px-4 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-tertiary/20 transition-all duration-300 whitespace-nowrap"
            >
              <Home className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Hive</span>
              <span className="hidden lg:inline text-xs opacity-70">({categoryCounts.hiveUpgrade})</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={categoryFilter} className="mt-6 animate-fade-in">
          {isLoading ? (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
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
                  No Items Available
                </CardTitle>
                <CardDescription>Check back later for new items!</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  The store is currently empty in this category. Keep completing habits to earn Honey, and new items will be added soon!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <div 
                  key={item.id.toString()} 
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <StoreItemCard 
                    item={item} 
                    isOwned={ownedItemIds.has(item.id.toString())}
                    userPoints={user ? Number(user.totalPoints) : 0}
                  />
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
