# Implementation Diagram - Dynamic Home Screen Features

## System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        App Entry Point                            │
│                       (RootNavigator)                             │
└────────────────────────────┬─────────────────────────────────────┘
                             │
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│                    BottomTabNavigator                             │
├──────────────────────────────────────────────────────────────────┤
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐ │
│  │   Home     │  │   Orders   │  │   Profile  │  │    Cart    │ │
│  │            │  │            │  │            │  │            │ │
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘ │
└────────────────┬─────────────────────────────────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────────────────────────────────┐
│                      HomeScreen                                   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Header + Notifications                                     │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Search Bar (clickable)  ──────┐                            │ │
│  └─────────────────────────────────┼────────────────────────────┘ │
│                                    │                              │
│  ┌─────────────────────────────────┼────────────────────────────┐ │
│  │  Quick Actions                  │ SearchScreen              │ │
│  │  • Search        ───────────────┤                            │ │
│  │  • Favorites  ─┐                │ (existing implementation)  │ │
│  │  • Coupons     │                │                            │ │
│  │  • Reviews     │                └────────────────────────────┘ │
│  │                │                                               │
│  │                ├─────────────────────┐                         │
│  │                │                     ▼                         │
│  │                │         ┌──────────────────────┐              │
│  │                │         │  FavoritesScreen     │ ✅ NEW       │
│  │                │         │                      │              │
│  │                │         │ - Display favorites  │              │
│  │                │         │ - Add/remove items   │              │
│  │                │         │ - Navigation to...   │              │
│  │                │         └──────────────────────┘              │
│  │                │                                               │
│  │                └───→ RestaurantScreen                         │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Categories Section                                          │ │
│  │  [Pizza] [Burger] [Chinese] [Sushi] [Cafe] [View All]       │ │
│  │    │                                              │           │
│  │    └──────────────────┬───────────────────────────┘           │
│  │                       │                                       │
│  │                       ▼                                       │
│  │         ┌──────────────────────────┐                         │
│  │         │  CategoryScreen          │ ✅ NEW                  │
│  │         │                          │                         │
│  │         │ - Category selector      │                         │
│  │         │ - Filtered restaurants   │                         │
│  │         │ - Pull to refresh        │                         │
│  │         │ - Back navigation        │                         │
│  │         └──────────────────────────┘                         │
│  │                  │                                            │
│  │                  ▼                                            │
│  │         RestaurantScreen                                     │
│  └──────────────────────────────────────────────────────────────┘ │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Popular Restaurants                                         │ │
│  │  ┌─────────────────────────────────────────────────────────┐ │
│  │  │  RestaurantCard (Enhanced)                              │ │
│  │  │  ┌───────────────────┬─────────────────────────────────┐ │
│  │  │  │ [Image/Icon] │ ♥ │ ← Favorite button               │ │
│  │  │  │              │   │★4.5 ← Rating badge              │ │
│  │  │  ├───────────────────┼─────────────────────────────────┤ │
│  │  │  │ Restaurant Name   │  Italian Cuisine                │ │
│  │  │  │ ⏱30min  🚗₹40  💳₹100                              │ │
│  │  │  └─────────────────────────────────────────────────────┘ │
│  │  └─────────────────────────────────────────────────────────┘ │
│  └──────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## Component Interaction Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        User Actions                                  │
└────────────┬────────────┬────────────┬────────────┬────────────────┘
             │            │            │            │
             ▼            ▼            ▼            ▼
        "Browse"    "View All      "Click            "Click
        Categories  Categories"    Heart"            Card"
             │            │            │            │
             ▼            ▼            ▼            ▼
        ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐
        │Category │ │Category  │ │Favorite  │ │Navigate to   │
        │Screen   │ │Screen    │ │Toggle    │ │Restaurant    │
        │(Browse) │ │(All)     │ │(Store    │ │Details       │
        │         │ │          │ │Update)   │ │              │
        └────┬────┘ └─────┬────┘ └────┬─────┘ └────┬─────────┘
             │            │           │            │
             └────────────┴───────────┴────────────┘
                          │
                          ▼
            ┌──────────────────────────────┐
            │   State Updates & Navigation │
            │                              │
            │  - Zustand Store Updates     │
            │  - React State Changes       │
            │  - Navigation Dispatch       │
            │  - Component Re-renders      │
            └──────────────────────────────┘
```

---

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                         User Interaction                              │
└──────────────────────────┬───────────────────────────────────────────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │CategorySc│  │Favorites │  │Restaurant│
        │Screen    │  │Screen    │  │Card      │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             │             │      ┌──────┴──────┐
             │             │      │             │
             ▼             ▼      ▼             ▼
        ┌─────────────────────────────────────────┐
        │   restaurantService                     │
        │   - getAllRestaurants()                 │
        │   - API calls via Axios                 │
        └────────────┬────────────────────────────┘
                     │
                     ▼
        ┌─────────────────────────────┐
        │   Backend API               │
        │   GET /api/restaurants/all  │
        │   GET /api/restaurants/:id  │
        │   GET /api/restaurants/     │
        │       search                │
        └────────┬────────────────────┘
                 │
                 ▼
        ┌─────────────────────────────┐
        │   MongoDB Database          │
        │   - Restaurants Collection  │
        │   - MenuItems Collection    │
        │   - Users (favorites)       │
        └─────────────────────────────┘

             Data Flow ↓

        ┌─────────────────────────────┐
        │   API Response              │
        │   {                         │
        │     restaurants: [...]      │
        │   }                         │
        └────────────┬────────────────┘
                     │
    ┌────────────────┼────────────────┐
    │                │                │
    ▼                ▼                ▼
┌───────────────┐ ┌──────────────┐ ┌─────────────────┐
│ useState():   │ │Zustand Store │ │State updates    │
│ restaurants,  │ │ favorites    │ │ & component     │
│ loading,      │ │ - add        │ │ re-render       │
│ refreshing    │ │ - remove     │ │                 │
└───────────────┘ │ - check      │ └─────────────────┘
                  │ - clear      │
                  └──────────────┘

    ▼ ▼ ▼

┌─────────────────────────────────────────┐
│      Component Rendering                │
│                                         │
│  - CategoryScreen displays filtered     │
│  - FavoritesScreen displays favorites   │
│  - RestaurantCard shows details         │
│  - UI reflects current state            │
└─────────────────────────────────────────┘
```

---

## Navigation Stack

```
┌────────────────────────────────────────────────────────────────┐
│                      AppNavigator                              │
│                    (Root Stack)                                │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  Tabs (BottomTabNavigator)                               │ │
│  │  ├─ Home                                                 │ │
│  │  ├─ Orders                                               │ │
│  │  ├─ Profile                                              │ │
│  │  └─ Cart                                                 │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  Modal Screens (Stack Group):                                │
│  ├─ RestaurantDetails (RestaurantScreen)                    │ │
│  ├─ ItemCustomization (ItemCustomizationScreen)             │ │
│  ├─ Search (SearchScreen)              ✅ EXISTING           │ │
│  ├─ SearchFilters (SearchFiltersScreen)✅ EXISTING           │ │
│  ├─ Favorites (FavoritesScreen)        ✅ NEW                │ │
│  ├─ Categories (CategoryScreen)        ✅ NEW                │ │
│  ├─ Notifications (NotificationsScreen)                      │ │
│  ├─ Coupons (CouponsScreen)                                  │ │
│  ├─ RatingsReviews (RatingsReviewsScreen)                    │ │
│  ├─ Cart (CartScreen)                                        │ │
│  ├─ Checkout (CheckoutScreen)                                │ │
│  ├─ OrderTracking (OrderTrackingScreen)                      │ │
│  └─ OrderSuccessScreen (OrderSuccessScreen)                  │ │
│                                                                │
└────────────────────────────────────────────────────────────────┘

Navigation Routes:
  navigation.navigate("Tabs", { screen: "Home" })
  navigation.navigate("Search")
  navigation.navigate("Favorites")    ← NEW
  navigation.navigate("Categories")   ← NEW
  navigation.navigate("RestaurantStack", {
    screen: "RestaurantDetails",
    params: { restaurantName, rating, id }
  })
```

---

## State Management Structure

```
┌────────────────────────────────────────────────────────────────┐
│              Zustand Store (favoriteStore)                     │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  State:                                                       │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ favorites: [                                           │ │
│  │   {                                                    │ │
│  │     id: string,                                        │ │
│  │     name: string,                                      │ │
│  │     rating: number,                                    │ │
│  │     cuisine?: string,                                  │ │
│  │     imageUrl?: string,                                 │ │
│  │     type: "restaurant" | "dish"                        │ │
│  │   },                                                   │ │
│  │   ...                                                  │ │
│  │ ]                                                      │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                                │
│  Actions:                                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ addFavorite(item)      → Add item to favorites        │ │
│  │ removeFavorite(id)     → Remove item from favorites   │ │
│  │ isFavorite(id)         → Check if item is favorited   │ │
│  │ clearFavorites()       → Clear all favorites          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                                │
│  Usage:                                                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ const store = useFavoriteStore();                      │ │
│  │ const isFaved = store.isFavorite(id);                 │ │
│  │ store.addFavorite({ id, name, rating, ... });        │ │
│  │ store.removeFavorite(id);                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘

Local Component States:
  ┌─────────────────────┐     ┌─────────────────────┐
  │  CategoryScreen     │     │  FavoritesScreen    │
  ├─────────────────────┤     ├─────────────────────┤
  │ - selectedCategory  │     │ - refreshing        │
  │ - restaurants       │     │                     │
  │ - filteredRestaurants
  │ - loading           │     
  │ - refreshing        │     
  └─────────────────────┘     └─────────────────────┘

  ┌─────────────────────┐
  │  RestaurantCard     │
  ├─────────────────────┤
  │ - favorite (local)  │
  │   (reflects store)  │
  └─────────────────────┘
```

---

## Component Composition

```
HomeScreen
├── Header
├── QuickActions
│   ├── Search Button → SearchScreen
│   ├── Favorites Button → FavoritesScreen
│   ├── Coupons Button
│   └── Reviews Button
├── Categories Section
│   └── FlatList (5 categories)
│       ├── View All → CategoryScreen
│       └── Individual cards → CategoryScreen
└── Popular Restaurants
    └── FlatList (restaurants)
        └── RestaurantCard
            ├── Image + Favorite Button
            ├── Info Section
            └── OnPress → RestaurantScreen

CategoryScreen
├── Header + Back Button
├── FlatList (Category Selector - Horizontal)
│   └── Category Item (with active state)
├── Results Header
└── FlatList (Restaurants - Vertical)
    └── RestaurantCard
        └── OnPress → RestaurantScreen

FavoritesScreen
├── Header + Back Button + Badge
├── Empty State (if no favorites)
│   ├── Icon
│   ├── Title
│   ├── Subtitle
│   └── Explore Button
└── FlatList (if has favorites)
    └── Favorite Item Card
        ├── Icon + Info
        └── Remove Button

RestaurantCard
├── Image Container
│   ├── Image/Icon Placeholder
│   ├── Favorite Button (Heart)
│   └── Rating Badge
└── Content
    ├── Restaurant Name + Cuisine
    └── Info Row (Delivery Time, Fee, Min Order)
```

---

## Event Flow Diagram

```
User Interaction
      │
      ├─→ "Browse Categories"
      │        │
      │        ▼
      │   CategoryScreen Mounts
      │        │
      │        ├─ Fetch restaurants (API)
      │        │   └─ Display in list
      │        │
      │        ├─ User selects category
      │        │   └─ Filter restaurants
      │        │
      │        ├─ User taps restaurant
      │        │   └─ Navigate to RestaurantScreen
      │        │
      │        └─ User taps back
      │            └─ Return to HomeScreen
      │
      ├─→ "Manage Favorites"
      │        │
      │        ▼
      │   FavoritesScreen Mounts
      │        │
      │        ├─ Load favorites from store
      │        │
      │        ├─ User removes favorite
      │        │   ├─ Update Zustand store
      │        │   └─ Update component state
      │        │
      │        ├─ User taps favorite item
      │        │   └─ Navigate to RestaurantScreen
      │        │
      │        └─ User taps back
      │            └─ Return to HomeScreen
      │
      └─→ "Add/Remove Favorite"
               │
               ▼
           RestaurantCard
               │
               ├─ User taps heart icon
               │   │
               │   ├─ Check current state
               │   │
               │   ├─ Update local state
               │   │
               │   ├─ Update Zustand store
               │   │   ├─ addFavorite()
               │   │   └─ removeFavorite()
               │   │
               │   ├─ Update UI
               │   │   └─ Heart icon changes
               │   │
               │   └─ Component re-renders
               │
               └─ Store persists (in memory)
                   └─ Available in FavoritesScreen
```

---

## API Integration Points

```
┌──────────────────────────────────────────────────────┐
│           restaurantService.ts                       │
├──────────────────────────────────────────────────────┤
│                                                      │
│  getAllRestaurants()                                 │
│  │                                                   │
│  ├─ Called from: CategoryScreen, HomeScreen         │
│  │                                                   │
│  ├─ Request: GET /api/restaurants/all               │
│  │                                                   │
│  ├─ Response:                                        │
│  │ {                                                 │
│  │   restaurants: [                                  │
│  │     {                                             │
│  │       _id, name, cuisine, rating,                │
│  │       deliveryTime, deliveryFee,                 │
│  │       minimumOrder, ...                          │
│  │     },                                            │
│  │     ...                                           │
│  │   ]                                               │
│  │ }                                                 │
│  │                                                   │
│  └─ Error Handling: Console log + graceful failure  │
│                                                      │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│           useFavoriteStore (Zustand)                 │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Local Store (No API)                               │
│  │                                                   │
│  ├─ Used by: RestaurantCard, FavoritesScreen        │
│  │                                                   │
│  ├─ Operations:                                      │
│  │   • addFavorite()                                 │
│  │   • removeFavorite()                              │
│  │   • isFavorite()                                  │
│  │   • clearFavorites()                              │
│  │                                                   │
│  ├─ Persistence: In-memory (session only)           │
│  │                                                   │
│  └─ Future: Backend sync with /api/user/favorites   │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## Summary

This architecture provides:
- ✅ Clean component separation
- ✅ Centralized state management
- ✅ Efficient data flow
- ✅ Proper error handling
- ✅ Scalable navigation
- ✅ Reusable components
- ✅ Performance optimization
