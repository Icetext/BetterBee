# BetterBee Authentication App

## Overview
A habit tracking application with Internet Identity authentication that requires users to log in before accessing any features. Includes a gamification system with achievements to motivate users, a social hive system for community interaction, an expanded virtual store where users can spend earned Honey points on extensive customization items across multiple categories including social and community consumable items, and a comprehensive user profile system for managing personal customizations.

## Authentication System
- Users must authenticate using Internet Identity before accessing the main application
- Display login/logout functionality with clear authentication status
- All habit tracking features are protected and only accessible to authenticated users
- Implement proper error handling for authentication failures and network issues
- Add comprehensive input validation and sanitization for all user inputs
- Ensure proper authorization checks on all protected endpoints

## Habit Tracking Module

### Data Structures
- **Habit**: Contains habit information including name, description, and creation date, associated with a specific user
- **HabitLog**: Records habit completion entries with date stamps, linked to both user and habit

### Core Functionality
- Create new habits for authenticated users with proper validation and error handling
- Retrieve all active habits for the current user with graceful empty state handling
- Log habit completions for the current date (one entry per user/habit/date combination) with duplicate prevention
- Remove habit completion logs for the current date with confirmation feedback
- All habit operations are user-specific and require authentication with proper authorization checks
- Handle edge cases including invalid dates, missing habits, and concurrent operations
- Provide clear user feedback for all habit operations including success and failure states

## Gamification Module

### Data Structures
- **Achievement**: Admin-defined achievements containing id, name, description, and criteria for earning
- **UserAchievement**: Records when a user earns an achievement, linking userId, achievementId, and dateAwarded

### Core Functionality
- Store predefined achievements that users can earn with proper data validation
- Track which achievements each user has earned with award dates and duplicate prevention
- Automatically check and award achievements when users complete habits with proper error handling
- Award Honey points to users for habit completions with transaction safety
- Prevent duplicate achievement awards to the same user with robust checking
- Display celebratory feedback when achievements are unlocked with proper state management
- Handle edge cases in achievement calculation and award processing

## User Profile Module

### Data Structures
- **UserProfile**: Contains user profile information including display name, bio, join date, and customization preferences
- **UserCustomizations**: Tracks active/equipped customizations across all categories for each user

### Core Functionality
- Create and update user profile information including display name and bio with input validation
- Retrieve user profile data for the authenticated user with proper error handling
- Manage equipped customizations across all categories with single item per category enforcement
- Apply equipped customizations to user's app experience with real-time visual updates and error recovery
- Preview purchased items before equipping them with proper state management
- Switch between owned customizations with immediate visual updates and clear feedback
- Store user's active customization preferences persistently with data integrity checks
- Enforce single item equipped per category constraint with proper validation
- Handle edge cases including missing profiles, invalid customizations, and concurrent updates

## Virtual Store Module

### Data Structures
- **StoreItem**: Contains item information including id, name, description, category, subcategory, price in Honey points, and availability status
- **UserPurchase**: Records user purchases linking userId, itemId, and purchase date
- **UserInventory**: Tracks owned items and their equipped status for each user

### Store Categories and Items
The backend must be pre-populated with all the following items, each with appropriate names, descriptions, categories, subcategories, and Honey point pricing:

#### Dashboard Themes
- **Color Palettes**: Zen Green (calming green tones), Focus Blue (productivity-focused blue), Sunset Orange (warm orange gradients), Midnight (dark theme with purple accents)
- **Static Backgrounds**: Mountain (serene mountain landscape), Forest (peaceful forest scene), Beach (tropical beach view)
- **Animated Backgrounds**: Gentle Rain (subtle rain animation), Twinkling Stars (night sky with stars), Drifting Clouds (slow-moving cloud animation)
- **Seasonal Themes**: Spring Bloom (cherry blossom theme), Winter Cozy (warm winter theme)

#### Profile Flair
- **Profile Picture Frames**: Golden Laurel (ornate gold frame), Neon Hex (futuristic hexagonal frame), Blooming Vine (nature-inspired frame)
- **Profile Banners**: Various decorative banners for profile backgrounds
- **User Titles**: Habit Master (for consistent users), Community Bee (for social users), Streak Champion (for long streaks)
- **Purchasable Badges**: Achievement-style badges for profile display

#### App-Wide Customization
- **Custom App Icons**: Alternative app icon designs
- **Sound Packs**: Nature (natural sounds), 8-Bit (retro gaming sounds), Calm (peaceful ambient sounds)

#### Avatar Customization
- **Stripe Colors**: Blue (blue accent stripes), Rainbow (multicolor stripes), Metallic (shimmering metallic stripes)
- **Full Skins**: Robot Bee (mechanical bee appearance), Fuzzy Bee (extra fluffy texture), Glow Bee (luminescent effect)
- **Hats**: Various hat options for bee avatar
- **Face Accessories**: Glasses, masks, and other facial items
- **Antennae**: Different antennae styles and decorations
- **Clothing**: Outfits and accessories for the bee avatar
- **Handheld Items**: Tools, flowers, and other items the bee can hold

#### Social & Community Items (Consumables)
- **Gifts for Other Users**: Virtual presents that can be sent to other community members
- **Point Boosts**: Temporary multipliers for Honey point earning
- **Virtual Coffee/Tea**: Social items for sharing virtual beverages
- **Mystery Box**: Random reward containers
- **Super-Kudos**: Enhanced appreciation messages
- **Challenge Shout-Out**: Public recognition for achievements
- **Reaction Packs**: Emoji and reaction sets for social interactions

### Core Functionality
- Pre-populate backend with all specified customization items and social/community consumable items with detailed descriptions and appropriate Honey point pricing
- Process purchases by deducting Honey points from user accounts and recording ownership with transaction safety
- Prevent duplicate purchases of the same item by the same user with robust validation (except for consumable items which can be purchased multiple times)
- Track user inventory and equipped items for each category and subcategory with data integrity
- Handle consumable item redemption and usage with appropriate effects and feedback
- Validate sufficient Honey points before allowing purchases with clear error messaging
- Support comprehensive item previewing across all categories with proper state management
- Enable equipping functionality for all customization types with single item per category constraint and validation
- Enable unequipping functionality for all customization types with proper state updates
- Apply equipped dashboard themes to change color schemes, backgrounds, and layout styles with error recovery
- Display equipped profile flair in user profiles and throughout the app with proper rendering
- Show equipped avatar customizations in user representation across the application with layered rendering
- Implement app-wide customizations like custom icons and sound effects with proper integration
- Process social/community consumable items with appropriate effects (sending gifts, applying boosts, etc.)
- Handle edge cases including insufficient funds, invalid items, and concurrent purchase attempts
- Provide comprehensive error handling and user feedback for all store operations

## Hives Module

### Data Structures
- **Hive**: Contains hive information including id, name, description, creator, creation date, and public/private status
- **HiveMember**: Records membership relationships between users and hives, including member role and join date
- **ChatMessage**: Contains message data including id, hive id, sender, message content, and timestamp

### Core Functionality
- Create new hives with the creator automatically set as admin and proper validation
- Join public hives as a regular member with membership verification
- List public hives with pagination support and proper error handling
- Manage hive membership and verify member status with authorization checks
- All hive operations require authenticated users with proper security validation
- Handle edge cases including invalid hive data, membership conflicts, and authorization failures
- Provide clear user feedback for all hive operations

## Chat Module

### Core Functionality
- Post messages to hives (only for hive members) with proper authorization and input validation
- Fetch paginated messages for a specific hive (only for hive members) with error handling
- Verify user membership before allowing message posting or retrieval with security checks
- Store chat messages with timestamps and sender information with data integrity
- Support real-time message display with smooth animations and proper state management
- Handle edge cases including empty chats, invalid messages, and network failures
- Implement proper message sanitization and content validation

## Backend Requirements
- Pre-populate the store inventory with all specified customization items and social/community consumable items, ensuring each item has proper categorization, unique names, detailed descriptions, appropriate Honey point pricing, and isAvailable=true status
- Ensure all Dashboard Themes, Profile Flair, App-Wide Customization, Avatar Customization, and Social & Community Items are immediately available for purchase and use
- Implement comprehensive store item management with proper data validation and error handling
- Process purchases for all item types including consumables with transaction safety
- Handle consumable item usage and effects with appropriate feedback systems
- Provide endpoints to fetch store inventory organized by categories and subcategories
- Implement enhanced item equipping system for all customization categories
- Support multiple purchases of consumable items while preventing duplicate purchases of permanent items
- Conduct comprehensive code review and fix all syntax errors, logical flaws, and runtime errors
- Review and fix bugs in user management system that stores and identifies users by their Internet Identity principal
- Debug and enhance user record creation when users first authenticate, including totalPoints field for Honey points
- Provide endpoints to verify user authentication status with proper error handling
- Review and fix user-specific habit data storage and completion logs linked to their Internet Identity principal
- Debug habit creation, retrieval, logging, and unlogging functionality with comprehensive error handling
- Review achievement and user achievement storage using OrderedMap structures keyed by principal and achievement id
- Debug checkAndAwardAchievements function that evaluates criteria (such as 7-day streaks) and awards achievements without duplicates
- Fix logHabit function to properly increment user totalPoints (Honey points) and trigger achievement checking after successful habit logging
- Review and debug query endpoints to fetch user's earned achievements and all available achievements
- Debug hive data storage including hive details, membership records, and chat messages
- Review hive creation functionality that automatically assigns creator as admin
- Debug join hive functionality for public hives with proper validation
- Fix paginated listing of public hives with error handling
- Review chat message posting with hive membership verification and input sanitization
- Debug paginated message retrieval with hive membership verification
- Add user profile management endpoints to create, update, and retrieve user profile information with validation
- Implement user customization tracking system to store and manage equipped items across all categories
- Provide endpoints to equip/unequip purchased customizations and retrieve user's active customizations
- Enforce single item equipped per category constraint when equipping items with proper validation
- Create functionality to apply user's equipped customizations to their app experience
- Ensure all habit-related, achievement-related, hive-related, chat-related, profile-related, and store-related endpoints require authenticated users (no anonymous access)
- Implement comprehensive input validation and sanitization for all user inputs
- Add proper authorization checks to prevent privilege escalation and unauthorized access
- Implement robust error handling with appropriate error codes and messages
- Add comprehensive logging for debugging and monitoring
- Handle edge cases including concurrent operations, invalid data, and system failures
- Ensure data integrity and consistency across all operations
- Implement proper async/await patterns and exception handling
- Add rate limiting and abuse prevention measures where appropriate
- Expose habit management, achievement, hive management, chat, profile management, and comprehensive store functions as shared or query methods callable from the frontend

## Frontend Requirements
- Update StoreSection and StoreItemCard components to fetch and display all pre-populated items from backend inventory, organized by category with proper loading states and error handling
- Display all specified customization items and social/community consumable items with responsive, interactive item cards
- Show appropriate buttons for each item type: "Redeem" for unpurchased items, "Equipped" for currently equipped items, "Unequip" for equipped items, "Use Now" for owned consumables, and "Buy More" for consumables
- Implement real-time UI updates when items are redeemed, equipped, unequipped, or used
- Ensure all redeemed items are immediately available in ProfilePage, AvatarDisplay, and ProfileBanner components
- Apply visual changes immediately when items are equipped or unequipped
- Display user's current Honey points balance with real-time updates after purchases
- Show affordability indicators and clear pricing for all items
- Handle consumable item usage with appropriate feedback and effects
- Support multiple purchases of consumable items while preventing duplicate purchases of permanent items
- Conduct comprehensive code review and fix all syntax errors, logical flaws, and runtime errors
- Login/logout button prominently displayed with hover animations and proper error handling
- Show current authentication status to the user with smooth transitions and error states
- Route protection that redirects unauthenticated users to login with proper state management
- Access to habit tracking features only after successful authentication with clear feedback
- Interface for creating new habits with animated form interactions and validation feedback
- Display list of user's active habits with card hover effects and empty state handling
- Ability to mark habits as completed for the current date with celebratory micro-interactions and error handling
- Ability to unmark habit completions for the current date with confirmation feedback
- Add confetti or badge pop animations when logging habits or unlocking achievements with proper state management
- Implement smooth transitions between tabs and dialogs with error recovery
- Add subtle button animations and hover effects throughout the interface with accessibility considerations
- Enhance chat interactions with auto-scrolling to new messages and animated message entry with error handling
- Make hive interactions more dynamic with smooth animations and proper state management
- Create comprehensive User Profile page accessible from main navigation with mobile-responsive design and error handling
- Display user profile information including display name, bio, join date, and current Honey points balance with proper formatting
- Provide editable profile fields for display name and bio with real-time validation and save functionality with error handling
- Show user's equipped customizations across all categories with visual previews and proper state management
- Create interactive customization management interface allowing users to equip/unequip owned items with error handling
- Organize user's purchased items by category with clear visual grouping and empty state handling
- Implement item preview functionality within profile page for all owned customizations with proper state management
- Add "Equip" and "Unequip" buttons for each owned item with immediate visual feedback and clear confirmation
- Apply equipped customizations throughout the entire app experience with real-time visual updates and error recovery
- Show equipped dashboard themes affecting color schemes, backgrounds, and layout styling across all pages with proper rendering
- Display equipped profile flair in user profiles and throughout the app with real-time updates and error handling
- Apply equipped avatar skins and colors to user representation across the application with immediate visual changes and proper layering
- Implement equipped sound pack integration for app-wide audio feedback with error handling
- Show equipped hive decorations in user's hive areas with real-time visual updates and proper state management
- Ensure StoreSection and StoreItemCard components are fully responsive and visually attractive with enhanced preview options
- Provide instant Honey balance updates and celebration animations on successful item redemption with error recovery
- Ensure seamless mobile and desktop experience with optimized touch interactions and responsive design
- Ensure store layout and interactions work smoothly on both mobile and desktop with proper error handling
- Integrate all specified store items seamlessly with existing color hierarchy and animation system
- Clean, responsive, mobile-first interface using Tailwind CSS with enhanced interactivity and accessibility
- Implement comprehensive error handling and user feedback for all failed actions
- Add proper loading states and skeleton screens for better user experience
- Ensure all async operations are properly handled with try-catch blocks
- Implement proper state management to prevent race conditions and inconsistent UI states
- Add input validation and sanitization on the frontend for security
- Ensure all user interactions provide clear feedback and handle edge cases gracefully
- Implement proper accessibility features including keyboard navigation and screen reader support
- Add comprehensive error boundaries to catch and handle React errors gracefully
- Ensure all network requests have proper timeout and retry mechanisms
- Implement proper caching strategies for improved performance and offline capability

## Enhanced Store and Profile Customization Interface Requirements
- Update StoreItemCard component to display "Equipped" button label for currently equipped items with visually distinct styling and proper state management
- Add "Unequip" button next to equipped items in both store and profile interfaces with error handling
- Implement real-time UI feedback that instantly updates button states after equipping or unequipping actions with error recovery
- Enforce single item per category constraint in the UI, automatically unequipping previous item when equipping a new one in the same category with proper validation
- Ensure consistent equip/unequip functionality across both store and profile customization management interfaces with comprehensive error handling
- Display clear visual indicators for equipped items including button state changes and visual highlighting with proper accessibility
- Provide immediate visual confirmation when items are equipped or unequipped with smooth transitions and error states
- Maintain responsive design for enhanced equip/unequip controls on both mobile and desktop devices with proper touch handling
- Implement intuitive user experience with clear visual hierarchy for equipped vs unequipped items and proper error messaging
- Add hover effects and interactive feedback for all equip/unequip buttons and controls with accessibility considerations
- Add special UI handling for consumable items including usage buttons and quantity indicators
- Implement consumable item redemption interface with appropriate feedback and confirmation

## Profile and Avatar Customization Requirements
- Fix and enhance the ProfilePage component to properly display all equipped customizations with real-time visual updates and error handling
- Implement comprehensive avatar rendering system that layers and displays all equipped cosmetics with proper error recovery
- Create dynamic profile background system that applies equipped themes with proper fallbacks and error handling
- Implement profile flair display system that shows equipped frames, banners, titles, and badges with proper layering and error recovery
- Add visual feedback system that provides immediate confirmation when users equip or unequip customization items with error handling
- Create smooth transition animations when switching between different equipped customizations with proper state management
- Implement active state indicators to clearly show which items are currently equipped with proper accessibility
- Ensure all customization changes are reflected instantly across the profile page and avatar displays with error recovery
- Add responsive design support for customization displays on both mobile and desktop devices with proper touch handling
- Create layered rendering system for avatar components that properly combines multiple equipped items with error handling
- Implement profile banner and frame overlay system that correctly positions and displays equipped profile flair items with proper fallbacks
- Add visual preview system that allows users to see how customizations will look with proper state management and error handling
- Ensure customization state persistence so that equipped items remain visually applied across app sessions with proper error recovery
- Create interactive customization interface with clear visual hierarchy and intuitive controls with comprehensive error handling

## Navigation Requirements
- Make the BetterBee logo in the app header clickable to navigate users back to the homepage/dashboard with proper error handling
- Ensure logo navigation works from all pages with proper state management and error recovery
- Implement smooth navigation transitions when clicking the logo with proper loading states
- Maintain responsive logo navigation functionality on both desktop and mobile devices with proper touch handling
- Ensure logo click navigation is intuitive and provides clear visual feedback with accessibility considerations

## Branding Requirements
- Display the official BetterBee logo (betterbee-icon.png) prominently in the app header with clickable navigation functionality and proper error handling
- Include the logo with animation and visual emphasis on main pages with proper fallbacks for loading failures
- Replace any placeholder or previous logo assets with betterbee-icon.png throughout the frontend with proper error handling
- Ensure the logo is properly sized and positioned for optimal visual impact with responsive design
- Add subtle animations to the logo display for enhanced user experience with proper performance considerations
- Make the logo interactive with hover effects and click feedback with accessibility support

## UI Enhancement Requirements
- Implement subtle animations and hover effects on all interactive elements with proper performance optimization
- Add smooth transitions between different application states and dialogs with error handling
- Enhance visual appeal with improved use of gradients and glows with proper fallbacks
- Implement micro-interactions for user feedback with proper state management and error recovery
- Add dynamic chat features including auto-scroll and animated message appearance with error handling
- Ensure all animations and effects work seamlessly on mobile devices with proper performance considerations
- Maintain responsive design principles across all enhanced UI components with comprehensive error handling
- Optimize store interface and profile customization interface for enhanced responsiveness and interactivity with proper error recovery
- Ensure all cosmetic applications and visual updates provide clear, immediate feedback to users with error handling
- Implement proper accessibility features for all UI enhancements including keyboard navigation and screen reader support

## UI Color System
- Implement a 5:3:1 color hierarchy across all frontend components and global styles with proper contrast ratios for accessibility
- Primary color (50% of accent/UI elements): Gold/yellow tones for main buttons, highlights, and primary actions
- Secondary color (30% of accent/UI elements): Orange tones for secondary buttons, cards, and supporting elements
- Tertiary accent (10% of accent/UI elements): Contrasting accent color for special highlights and call-to-action elements
- Neutrals/backgrounds (10%): Reserved for backgrounds, text, and neutral elements
- Use lively, warm, and attractive colors to create a vibrant, engaging look with proper accessibility compliance
- Update Tailwind and custom CSS variables in frontend/src/index.css to reflect this hierarchy with proper fallbacks
- Apply the new color hierarchy to key UI components with proper error handling and state management
- Ensure buttons, cards, highlights, and backgrounds follow the 5:3:1 ratio throughout the application with accessibility considerations
- Enhance color usage with gradients and glows for improved visual appeal with proper performance optimization

## Security and Error Handling Requirements
- Implement comprehensive input validation and sanitization on both frontend and backend
- Add proper authorization checks to prevent unauthorized access and privilege escalation
- Implement robust error handling with appropriate error codes, messages, and user feedback
- Add comprehensive logging for debugging and monitoring without exposing sensitive information
- Handle edge cases including concurrent operations, invalid data, network failures, and system errors
- Ensure data integrity and consistency across all operations with proper transaction handling
- Implement proper async/await patterns and exception handling throughout the codebase
- Add rate limiting and abuse prevention measures where appropriate
- Implement proper session management and authentication state handling
- Add comprehensive error boundaries and fallback UI components for graceful error recovery
- Ensure all network requests have proper timeout, retry mechanisms, and error handling
- Implement proper caching strategies with cache invalidation and error recovery
- Add comprehensive unit and integration tests to prevent regressions and ensure reliability

## User Flow
1. User visits the application with proper loading states and error handling
2. If not authenticated, user sees login screen with Internet Identity option, BetterBee logo, and clear error messaging for authentication failures
3. User authenticates via Internet Identity with smooth loading animations and comprehensive error handling
4. Upon successful login, user gains access to habit tracking features with welcome transitions, logo display, and proper error recovery
5. User can create new habits, view existing habits, and log/unlog completions with interactive feedback and comprehensive error handling
6. When user logs a habit completion, they earn Honey points and may unlock achievements with celebratory animations and proper error handling
7. User can visit the Store to browse and purchase all pre-populated customization items and social/community consumables with clear feedback, error handling, and proper state management
8. User can access their Profile page to view and edit personal information with validation, error handling, and proper state management
9. User can equip/unequip purchased customizations with immediate visual updates, clear feedback, and comprehensive error handling
10. User can preview and equip purchased items to customize their experience with real-time visual application and proper error recovery
11. User can use/redeem social/community consumable items with appropriate effects and feedback
12. User can participate in hive chats with dynamic message interactions and comprehensive error handling
13. User can click the BetterBee logo from any page to navigate back to the homepage/dashboard with proper error handling
14. User can logout, which returns them to the login screen with smooth transitions and proper state cleanup

## Data Storage
- User profiles linked to Internet Identity principals with comprehensive data validation and integrity checks
- User customization preferences and equipped items stored persistently with proper error handling and data consistency
- User-specific habit data stored in backend with proper validation and error handling
- Habit completion logs stored with date stamps and duplicate prevention with data integrity checks
- Achievement definitions stored persistently in backend with proper validation
- User achievement records stored with award dates and proper duplicate prevention
- All specified store items including social/community consumables pre-populated with comprehensive data validation and integrity checks
- Comprehensive user purchase records and inventory tracking with transaction safety and error handling
- Consumable item usage tracking and effects with proper data integrity
- Hive data including hive information, membership records, and chat messages with proper validation and error handling
- Authentication state managed between frontend and backend with proper security and error handling

## CI/CD Configuration
- GitHub Actions workflow file named ci-cd.yaml with proper error handling and notifications
- Workflow triggers on push and pull_request events to the main branch with proper validation
- Uses pnpm for dependency management and installation with proper caching and error handling
- Includes automated lint and test script execution with comprehensive coverage requirements
- Application content language: English with proper internationalization support for future expansion
