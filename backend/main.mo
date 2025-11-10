import Principal "mo:base/Principal";
import OrderedMap "mo:base/OrderedMap";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Text "mo:base/Text";
import Int "mo:base/Int";
import Nat "mo:base/Nat";
import Nat32 "mo:base/Nat32";
import Array "mo:base/Array";

import AccessControl "authorization/access-control";

actor BetterBee {
  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);
  transient let textMap = OrderedMap.Make<Text>(Text.compare);
  transient let intMap = OrderedMap.Make<Int>(Int.compare);
  transient let natMap = OrderedMap.Make<Nat>(Nat.compare);
  transient let nat32Map = OrderedMap.Make<Nat32>(Nat32.compare);

  var users : OrderedMap.Map<Principal, User> = principalMap.empty();
  var habits : OrderedMap.Map<Principal, OrderedMap.Map<Text, Habit>> = principalMap.empty();
  var habitLogs : OrderedMap.Map<Principal, OrderedMap.Map<Text, OrderedMap.Map<Int, HabitLog>>> = principalMap.empty();
  var userProfiles : OrderedMap.Map<Principal, UserProfile> = principalMap.empty();
  var achievements : OrderedMap.Map<Nat, Achievement> = natMap.empty();
  var userAchievements : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserAchievement>> = principalMap.empty();
  var hives : OrderedMap.Map<Nat32, Hive> = nat32Map.empty();
  var hiveMembers : OrderedMap.Map<Nat32, OrderedMap.Map<Principal, HiveMember>> = nat32Map.empty();
  var chatMessages : OrderedMap.Map<Nat32, OrderedMap.Map<Nat32, ChatMessage>> = nat32Map.empty();
  var storeItems : OrderedMap.Map<Nat, StoreItem> = natMap.empty();
  var userPurchases : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserPurchase>> = principalMap.empty();
  var userInventory : OrderedMap.Map<Principal, OrderedMap.Map<Nat, UserInventoryItem>> = principalMap.empty();
  var userCustomizations : OrderedMap.Map<Principal, UserCustomizations> = principalMap.empty();

  let accessControlState = AccessControl.initState();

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

  public shared ({ caller }) func registerUser() : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot register");
    };

    if (principalMap.contains(users, caller)) {
      Debug.trap("User already registered");
    };

    let newUser : User = {
      principal = caller;
      createdAt = Time.now();
      totalPoints = 0;
    };

    users := principalMap.put(users, caller, newUser);
  };

  public shared ({ caller }) func isAuthenticated() : async Bool {
    if (Principal.isAnonymous(caller)) {
      return false;
    };
    principalMap.contains(users, caller);
  };

  public shared ({ caller }) func getUser() : async User {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot access user data");
    };

    switch (principalMap.get(users, caller)) {
      case null { Debug.trap("User not found") };
      case (?user) { user };
    };
  };

  public query func getAllUsers() : async [User] {
    Iter.toArray(principalMap.vals(users));
  };

  public shared ({ caller }) func createHabit(name : Text, description : Text) : async Habit {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot create habits");
    };

    let habitId = name # Int.toText(Time.now());
    let newHabit : Habit = {
      id = habitId;
      name;
      description;
      createdAt = Time.now();
    };

    let userHabits = switch (principalMap.get(habits, caller)) {
      case null { textMap.empty<Habit>() };
      case (?existingHabits) { existingHabits };
    };

    let updatedHabits = textMap.put(userHabits, habitId, newHabit);
    habits := principalMap.put(habits, caller, updatedHabits);

    newHabit;
  };

  public query ({ caller }) func getHabits() : async [Habit] {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot fetch habits");
    };

    switch (principalMap.get(habits, caller)) {
      case null { [] };
      case (?userHabits) { Iter.toArray(textMap.vals(userHabits)) };
    };
  };

  public shared ({ caller }) func logHabit(habitId : Text) : async HabitLog {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot log habits");
    };

    let today = Time.now() / 86400000000000; // Convert to days
    let newLog : HabitLog = {
      habitId;
      date = today;
      completed = true;
    };

    let userLogs = switch (principalMap.get(habitLogs, caller)) {
      case null { textMap.empty<OrderedMap.Map<Int, HabitLog>>() };
      case (?existingLogs) { existingLogs };
    };

    let habitLogsForUser = switch (textMap.get(userLogs, habitId)) {
      case null { intMap.empty<HabitLog>() };
      case (?existingHabitLogs) { existingHabitLogs };
    };

    let updatedHabitLogs = intMap.put(habitLogsForUser, today, newLog);
    let updatedUserLogs = textMap.put(userLogs, habitId, updatedHabitLogs);
    habitLogs := principalMap.put(habitLogs, caller, updatedUserLogs);

    // Update user points and check achievements
    switch (principalMap.get(users, caller)) {
      case null {};
      case (?user) {
        let updatedUser = { user with totalPoints = user.totalPoints + 10 };
        users := principalMap.put(users, caller, updatedUser);
        await checkAndAwardAchievements(caller);
      };
    };

    newLog;
  };

  public shared ({ caller }) func unlogHabit(habitId : Text) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot unlog habits");
    };

    let today = Time.now() / 86400000000000; // Convert to days

    switch (principalMap.get(habitLogs, caller)) {
      case null { Debug.trap("No logs found for user") };
      case (?userLogs) {
        switch (textMap.get(userLogs, habitId)) {
          case null { Debug.trap("No logs found for habit") };
          case (?habitLogsForUser) {
            let updatedHabitLogs = intMap.delete(habitLogsForUser, today);
            let updatedUserLogs = textMap.put(userLogs, habitId, updatedHabitLogs);
            habitLogs := principalMap.put(habitLogs, caller, updatedUserLogs);
          };
        };
      };
    };
  };

  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    principalMap.get(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles := principalMap.put(userProfiles, caller, profile);
  };

  public query func getUserProfile(user : Principal) : async ?UserProfile {
    principalMap.get(userProfiles, user);
  };

  public query func getAllAchievements() : async [Achievement] {
    Iter.toArray(natMap.vals(achievements));
  };

  public query ({ caller }) func getUserAchievements() : async [UserAchievement] {
    switch (principalMap.get(userAchievements, caller)) {
      case null { [] };
      case (?userAch) { Iter.toArray(natMap.vals(userAch)) };
    };
  };

  func checkAndAwardAchievements(userId : Principal) : async () {
    // Example: Check for 7-day streak achievement
    let sevenDayStreakId = 1;

    // Check if user already has this achievement
    switch (principalMap.get(userAchievements, userId)) {
      case (?userAch) {
        if (natMap.contains(userAch, sevenDayStreakId)) {
          return;
        };
      };
      case null {};
    };

    // Check if user has 7 consecutive days of logs
    var hasStreak = true;
    let today = Time.now() / 86400000000000;

    for (i in Iter.range(0, 6)) {
      let day = today - i;
      var dayLogged = false;

      switch (principalMap.get(habitLogs, userId)) {
        case null { hasStreak := false };
        case (?userLogs) {
          for ((_, habitLogMap) in textMap.entries(userLogs)) {
            if (intMap.contains(habitLogMap, day)) {
              dayLogged := true;
            };
          };
        };
      };

      if (not dayLogged) {
        hasStreak := false;
      };
    };

    if (hasStreak) {
      let newUserAchievement : UserAchievement = {
        userId;
        achievementId = sevenDayStreakId;
        dateAwarded = Time.now();
      };

      let userAch = switch (principalMap.get(userAchievements, userId)) {
        case null { natMap.empty<UserAchievement>() };
        case (?existingAch) { existingAch };
      };

      let updatedUserAch = natMap.put(userAch, sevenDayStreakId, newUserAchievement);
      userAchievements := principalMap.put(userAchievements, userId, updatedUserAch);
    };
  };

  // Hives Module

  public shared ({ caller }) func createHive(name : Text, description : Text, isPublic : Bool) : async Hive {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot create hives");
    };

    let hiveId = Nat32.fromIntWrap(Time.now());
    let newHive : Hive = {
      id = hiveId;
      name;
      description;
      creator = caller;
      createdAt = Time.now();
      isPublic;
    };

    hives := nat32Map.put(hives, hiveId, newHive);

    let member : HiveMember = {
      hiveId;
      userId = caller;
      role = #admin;
      joinedAt = Time.now();
    };

    let members = switch (nat32Map.get(hiveMembers, hiveId)) {
      case null { principalMap.empty<HiveMember>() };
      case (?existingMembers) { existingMembers };
    };

    let updatedMembers = principalMap.put(members, caller, member);
    hiveMembers := nat32Map.put(hiveMembers, hiveId, updatedMembers);

    newHive;
  };

  public shared ({ caller }) func joinHive(hiveId : Nat32) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot join hives");
    };

    switch (nat32Map.get(hives, hiveId)) {
      case null { Debug.trap("Hive not found") };
      case (?hive) {
        if (not hive.isPublic) {
          Debug.trap("Cannot join private hive");
        };

        let member : HiveMember = {
          hiveId;
          userId = caller;
          role = #member;
          joinedAt = Time.now();
        };

        let members = switch (nat32Map.get(hiveMembers, hiveId)) {
          case null { principalMap.empty<HiveMember>() };
          case (?existingMembers) { existingMembers };
        };

        let updatedMembers = principalMap.put(members, caller, member);
        hiveMembers := nat32Map.put(hiveMembers, hiveId, updatedMembers);
      };
    };
  };

  public query func listPublicHives(page : Nat, pageSize : Nat) : async [Hive] {
    let allHives = Iter.toArray(nat32Map.vals(hives));
    let publicHives = Array.filter<Hive>(allHives, func(hive) { hive.isPublic });

    let start = page * pageSize;
    if (start >= publicHives.size()) {
      return [];
    };

    let end = if (start + pageSize > publicHives.size()) {
      publicHives.size();
    } else {
      start + pageSize;
    };

    Array.subArray(publicHives, start, end - start);
  };

  // Chat Module

  public shared ({ caller }) func postMessage(hiveId : Nat32, message : Text) : async ChatMessage {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot post messages");
    };

    if (not isHiveMember(hiveId, caller)) {
      Debug.trap("User is not a member of this hive");
    };

    let messageId = Nat32.fromIntWrap(Time.now());
    let newMessage : ChatMessage = {
      id = messageId;
      hiveId;
      sender = caller;
      message;
      timestamp = Time.now();
    };

    let messages = switch (nat32Map.get(chatMessages, hiveId)) {
      case null { nat32Map.empty<ChatMessage>() };
      case (?existingMessages) { existingMessages };
    };

    let updatedMessages = nat32Map.put(messages, messageId, newMessage);
    chatMessages := nat32Map.put(chatMessages, hiveId, updatedMessages);

    newMessage;
  };

  public query ({ caller }) func fetchMessages(hiveId : Nat32, page : Nat, pageSize : Nat) : async [ChatMessage] {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot fetch messages");
    };

    if (not isHiveMember(hiveId, caller)) {
      Debug.trap("User is not a member of this hive");
    };

    switch (nat32Map.get(chatMessages, hiveId)) {
      case null { [] };
      case (?messages) {
        let allMessages = Iter.toArray(nat32Map.vals(messages));
        let start = page * pageSize;
        if (start >= allMessages.size()) {
          return [];
        };

        let end = if (start + pageSize > allMessages.size()) {
          allMessages.size();
        } else {
          start + pageSize;
        };

        Array.subArray(allMessages, start, end - start);
      };
    };
  };

  func isHiveMember(hiveId : Nat32, userId : Principal) : Bool {
    switch (nat32Map.get(hiveMembers, hiveId)) {
      case null { false };
      case (?members) { principalMap.contains(members, userId) };
    };
  };

  // Store Module

  public query func getStoreInventory() : async [StoreItem] {
    Iter.toArray(natMap.vals(storeItems));
  };

  public shared ({ caller }) func purchaseItem(itemId : Nat) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot purchase items");
    };

    let item = switch (natMap.get(storeItems, itemId)) {
      case null { Debug.trap("Item not found") };
      case (?item) { item };
    };

    if (not item.isAvailable) {
      Debug.trap("Item is not available for purchase");
    };

    let user = switch (principalMap.get(users, caller)) {
      case null { Debug.trap("User not found") };
      case (?user) { user };
    };

    if (user.totalPoints < item.price) {
      Debug.trap("Insufficient points to purchase item");
    };

    // Check if user already owns the item
    switch (principalMap.get(userInventory, caller)) {
      case (?inventory) {
        if (natMap.contains(inventory, itemId)) {
          Debug.trap("Item already purchased");
        };
      };
      case null {};
    };

    // Deduct points
    let updatedUser = { user with totalPoints = user.totalPoints - item.price };
    users := principalMap.put(users, caller, updatedUser);

    // Record purchase
    let purchase : UserPurchase = {
      userId = caller;
      itemId;
      purchaseDate = Time.now();
    };

    let purchases = switch (principalMap.get(userPurchases, caller)) {
      case null { natMap.empty<UserPurchase>() };
      case (?existingPurchases) { existingPurchases };
    };

    let updatedPurchases = natMap.put(purchases, itemId, purchase);
    userPurchases := principalMap.put(userPurchases, caller, updatedPurchases);

    // Add to inventory
    let inventoryItem : UserInventoryItem = {
      itemId;
      isEquipped = false;
    };

    let inventory = switch (principalMap.get(userInventory, caller)) {
      case null { natMap.empty<UserInventoryItem>() };
      case (?existingInventory) { existingInventory };
    };

    let updatedInventory = natMap.put(inventory, itemId, inventoryItem);
    userInventory := principalMap.put(userInventory, caller, updatedInventory);
  };

  public query ({ caller }) func getUserInventory() : async [UserInventoryItem] {
    switch (principalMap.get(userInventory, caller)) {
      case null { [] };
      case (?inventory) { Iter.toArray(natMap.vals(inventory)) };
    };
  };

  public shared ({ caller }) func equipItem(itemId : Nat) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot equip items");
    };

    let item = switch (natMap.get(storeItems, itemId)) {
      case null { Debug.trap("Item not found") };
      case (?item) { item };
    };

    // Verify ownership
    let inventory = switch (principalMap.get(userInventory, caller)) {
      case null { Debug.trap("No inventory found for user") };
      case (?inventory) {
        if (not natMap.contains(inventory, itemId)) {
          Debug.trap("Item not found in inventory");
        };
        inventory;
      };
    };

    // Unequip all items in the same category
    let updatedInventory = natMap.map<UserInventoryItem, UserInventoryItem>(
      inventory,
      func(_id, invItem) {
        switch (natMap.get(storeItems, invItem.itemId)) {
          case null { invItem };
          case (?storeItem) {
            if (storeItem.category == item.category) {
              { invItem with isEquipped = false };
            } else {
              invItem;
            };
          };
        };
      },
    );

    // Equip the selected item
    let finalInventory = natMap.put(updatedInventory, itemId, { itemId; isEquipped = true });
    userInventory := principalMap.put(userInventory, caller, finalInventory);
  };

  public shared ({ caller }) func unequipItem(itemId : Nat) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot unequip items");
    };

    switch (principalMap.get(userInventory, caller)) {
      case null { Debug.trap("No inventory found for user") };
      case (?inventory) {
        switch (natMap.get(inventory, itemId)) {
          case null { Debug.trap("Item not found in inventory") };
          case (?item) {
            let updatedItem = { item with isEquipped = false };
            let updatedInventory = natMap.put(inventory, itemId, updatedItem);
            userInventory := principalMap.put(userInventory, caller, updatedInventory);
          };
        };
      };
    };
  };

  // Customization Management

  public shared ({ caller }) func equipCustomization(category : ItemCategory, itemId : Nat) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot equip customizations");
    };

    // Verify ownership
    switch (principalMap.get(userInventory, caller)) {
      case null { Debug.trap("No inventory found for user") };
      case (?inventory) {
        if (not natMap.contains(inventory, itemId)) {
          Debug.trap("Item not found in inventory");
        };
      };
    };

    // Update customizations
    let currentCustomizations = switch (principalMap.get(userCustomizations, caller)) {
      case null {
        {
          dashboardTheme = null;
          profileFlair = null;
          appCustomization = null;
          avatarCustomization = null;
          hiveUpgrade = null;
        };
      };
      case (?existing) { existing };
    };

    let updatedCustomizations = switch (category) {
      case (#dashboardTheme) { { currentCustomizations with dashboardTheme = ?itemId } };
      case (#profileFlair) { { currentCustomizations with profileFlair = ?itemId } };
      case (#appCustomization) { { currentCustomizations with appCustomization = ?itemId } };
      case (#avatarCustomization) { { currentCustomizations with avatarCustomization = ?itemId } };
      case (#hiveUpgrade) { { currentCustomizations with hiveUpgrade = ?itemId } };
      case (#socialCommunity) { currentCustomizations };
    };

    userCustomizations := principalMap.put(userCustomizations, caller, updatedCustomizations);
  };

  public query ({ caller }) func getActiveCustomizations() : async ?UserCustomizations {
    principalMap.get(userCustomizations, caller);
  };

  public shared ({ caller }) func unequipCustomization(category : ItemCategory) : async () {
    if (Principal.isAnonymous(caller)) {
      Debug.trap("Anonymous users cannot unequip customizations");
    };

    let currentCustomizations = switch (principalMap.get(userCustomizations, caller)) {
      case null {
        {
          dashboardTheme = null;
          profileFlair = null;
          appCustomization = null;
          avatarCustomization = null;
          hiveUpgrade = null;
        };
      };
      case (?existing) { existing };
    };

    let updatedCustomizations = switch (category) {
      case (#dashboardTheme) { { currentCustomizations with dashboardTheme = null } };
      case (#profileFlair) { { currentCustomizations with profileFlair = null } };
      case (#appCustomization) { { currentCustomizations with appCustomization = null } };
      case (#avatarCustomization) { { currentCustomizations with avatarCustomization = null } };
      case (#hiveUpgrade) { { currentCustomizations with hiveUpgrade = null } };
      case (#socialCommunity) { currentCustomizations };
    };

    userCustomizations := principalMap.put(userCustomizations, caller, updatedCustomizations);
  };
};

