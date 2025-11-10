import OrderedMap "mo:base/OrderedMap";
import Principal "mo:base/Principal";
import Text "mo:base/Text";
import Int "mo:base/Int";
import Nat "mo:base/Nat";
import Nat32 "mo:base/Nat32";

module {
  type User = {
    principal : Principal;
    createdAt : Int;
    totalPoints : Nat;
  };

  type Habit = {
    id : Text;
    name : Text;
    description : Text;
    createdAt : Int;
  };

  type HabitLog = {
    habitId : Text;
    date : Int;
    completed : Bool;
  };

  type UserProfile = {
    displayName : Text;
    bio : Text;
    joinDate : Int;
    totalPoints : Nat;
  };

  type Achievement = {
    id : Nat;
    name : Text;
    description : Text;
    criteria : Text;
  };

  type UserAchievement = {
    userId : Principal;
    achievementId : Nat;
    dateAwarded : Int;
  };

  type Hive = {
    id : Nat32;
    name : Text;
    description : Text;
    creator : Principal;
    createdAt : Int;
    isPublic : Bool;
  };

  type HiveMember = {
    hiveId : Nat32;
    userId : Principal;
    role : HiveRole;
    joinedAt : Int;
  };

  type HiveRole = {
    #admin;
    #member;
  };

  type ChatMessage = {
    id : Nat32;
    hiveId : Nat32;
    sender : Principal;
    message : Text;
    timestamp : Int;
  };

  type StoreItem = {
    id : Nat;
    name : Text;
    description : Text;
    category : ItemCategory;
    subcategory : ItemSubcategory;
    price : Nat;
    isAvailable : Bool;
  };

  type ItemCategory = {
    #dashboardTheme;
    #profileFlair;
    #appCustomization;
    #avatarCustomization;
    #socialCommunity;
    #hiveUpgrade;
  };

  type ItemSubcategory = {
    #colorPalette;
    #staticBackground;
    #animatedBackground;
    #seasonalTheme;
    #profileFrame;
    #profileBanner;
    #userTitle;
    #badge;
    #customIcon;
    #soundPack;
    #stripeColor;
    #fullSkin;
    #hat;
    #faceAccessory;
    #antenna;
    #clothing;
    #handheldItem;
    #hiveDecoration;
    #consumableGift;
    #pointBoost;
    #virtualCoffee;
    #mysteryBox;
    #superKudos;
    #challengeShoutout;
    #reactionPack;
  };

  type UserPurchase = {
    userId : Principal;
    itemId : Nat;
    purchaseDate : Int;
  };

  type UserInventoryItem = {
    itemId : Nat;
    isEquipped : Bool;
  };

  type UserCustomizations = {
    dashboardTheme : ?Nat;
    profileFlair : ?Nat;
    appCustomization : ?Nat;
    avatarCustomization : ?Nat;
    hiveUpgrade : ?Nat;
  };

  type OldActor = {
    users : OrderedMap.Map<Principal, User>;
    habits : OrderedMap.Map<Principal, OrderedMap.Map<Text, Habit>>;
    habitLogs : OrderedMap.Map<Principal, OrderedMap.Map<Text, OrderedMap.Map<Int, HabitLog>>>;
    userProfiles : OrderedMap.Map<Principal, UserProfile>;
    achievements : OrderedMap.Map<Nat, Achievement>;
    userAchievements : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserAchievement>>;
    hives : OrderedMap.Map<Nat32, Hive>;
    hiveMembers : OrderedMap.Map<Nat32, OrderedMap.Map<Principal, HiveMember>>;
    chatMessages : OrderedMap.Map<Nat32, OrderedMap.Map<Nat32, ChatMessage>>;
    storeItems : OrderedMap.Map<Nat, StoreItem>;
    userPurchases : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserPurchase>>;
    userInventory : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserInventoryItem>>;
    userCustomizations : OrderedMap.Map<Principal, UserCustomizations>;
  };

  type NewActor = OldActor;

  public func run(old : OldActor) : NewActor {
    old;
  };
};
