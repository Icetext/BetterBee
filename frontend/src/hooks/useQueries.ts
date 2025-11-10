import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { User, Habit, HabitLog, Achievement, UserAchievement, Hive, ChatMessage, StoreItem, UserInventoryItem, UserProfile, UserCustomizations } from '../backend';
import { ItemCategory } from '../backend';

export function useIsAuthenticated() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAuthenticated'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isAuthenticated();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUser() {
  const { actor, isFetching } = useActor();

  return useQuery<User>({
    queryKey: ['user'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getUser();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useRegisterUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.registerUser();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['isAuthenticated'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

export function useGetAllUsers() {
  const { actor, isFetching } = useActor();

  return useQuery<User[]>({
    queryKey: ['allUsers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetHabits() {
  const { actor, isFetching } = useActor();

  return useQuery<Habit[]>({
    queryKey: ['habits'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHabits();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateHabit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, description }: { name: string; description: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      if (!name.trim()) throw new Error('Habit name is required');
      if (name.length > 50) throw new Error('Habit name must be 50 characters or less');
      if (description.length > 200) throw new Error('Description must be 200 characters or less');
      return actor.createHabit(name.trim(), description.trim());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
}

export function useLogHabit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (habitId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.logHabit(habitId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['userAchievements'] });
    },
  });
}

export function useUnlogHabit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (habitId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.unlogHabit(habitId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

export function useGetAllAchievements() {
  const { actor, isFetching } = useActor();

  return useQuery<Achievement[]>({
    queryKey: ['allAchievements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAchievements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserAchievements() {
  const { actor, isFetching } = useActor();

  return useQuery<UserAchievement[]>({
    queryKey: ['userAchievements'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserAchievements();
    },
    enabled: !!actor && !isFetching,
  });
}

// User Profile Module

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['callerUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  // Return custom state that properly reflects actor dependency
  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not initialized');
      if (!profile.displayName.trim()) throw new Error('Display name is required');
      if (profile.displayName.length > 50) throw new Error('Display name must be 50 characters or less');
      if (profile.bio.length > 500) throw new Error('Bio must be 500 characters or less');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['callerUserProfile'] });
    },
  });
}

// Hives Module

export function useListPublicHives(page: number, pageSize: number) {
  const { actor, isFetching } = useActor();

  return useQuery<Hive[]>({
    queryKey: ['publicHives', page, pageSize],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPublicHives(BigInt(page), BigInt(pageSize));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateHive() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, description, isPublic }: { name: string; description: string; isPublic: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      if (!name.trim()) throw new Error('Hive name is required');
      if (name.length > 50) throw new Error('Hive name must be 50 characters or less');
      if (description.length > 200) throw new Error('Description must be 200 characters or less');
      return actor.createHive(name.trim(), description.trim(), isPublic);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publicHives'] });
    },
  });
}

export function useJoinHive() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (hiveId: number) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.joinHive(hiveId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publicHives'] });
    },
  });
}

// Chat Module

export function useFetchMessages(hiveId: number, page: number, pageSize: number) {
  const { actor, isFetching } = useActor();

  return useQuery<ChatMessage[]>({
    queryKey: ['chatMessages', hiveId, page, pageSize],
    queryFn: async () => {
      if (!actor) return [];
      return actor.fetchMessages(hiveId, BigInt(page), BigInt(pageSize));
    },
    enabled: !!actor && !isFetching && hiveId > 0,
    retry: false,
  });
}

export function usePostMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ hiveId, message }: { hiveId: number; message: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      if (!message.trim()) throw new Error('Message cannot be empty');
      if (message.length > 500) throw new Error('Message must be 500 characters or less');
      return actor.postMessage(hiveId, message.trim());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['chatMessages', variables.hiveId] });
    },
  });
}

// Store Module

export function useGetStoreInventory() {
  const { actor, isFetching } = useActor();

  return useQuery<StoreItem[]>({
    queryKey: ['storeInventory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStoreInventory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserInventory() {
  const { actor, isFetching } = useActor();

  return useQuery<UserInventoryItem[]>({
    queryKey: ['userInventory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserInventory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePurchaseItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.purchaseItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['userInventory'] });
    },
  });
}

// Customization Module

export function useGetActiveCustomizations() {
  const { actor, isFetching } = useActor();

  return useQuery<UserCustomizations | null>({
    queryKey: ['activeCustomizations'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getActiveCustomizations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEquipCustomization() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ category, itemId }: { category: ItemCategory; itemId: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.equipCustomization(category, itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeCustomizations'] });
      queryClient.invalidateQueries({ queryKey: ['userInventory'] });
    },
  });
}

export function useUnequipCustomization() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (category: ItemCategory) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.unequipCustomization(category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeCustomizations'] });
      queryClient.invalidateQueries({ queryKey: ['userInventory'] });
    },
  });
}

// Legacy equip/unequip functions - kept for backward compatibility but deprecated
export function useEquipItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.equipItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userInventory'] });
      queryClient.invalidateQueries({ queryKey: ['activeCustomizations'] });
    },
  });
}

export function useUnequipItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.unequipItem(itemId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userInventory'] });
      queryClient.invalidateQueries({ queryKey: ['activeCustomizations'] });
    },
  });
}
