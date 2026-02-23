# Developer Guide - Dynamic Home Features Maintenance

## Overview
This guide provides information for developers maintaining and extending the dynamic home screen features (CategoryScreen, FavoritesScreen, and RestaurantCard enhancements).

---

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Key Components](#key-components)
3. [State Management](#state-management)
4. [Common Tasks](#common-tasks)
5. [Debugging Guide](#debugging-guide)
6. [Performance Tips](#performance-tips)
7. [Testing Guide](#testing-guide)
8. [Troubleshooting](#troubleshooting)

---

## Architecture Overview

### Component Structure
```
HomeScreen
  ├── CategorySection (links to CategoryScreen)
  ├── QuickActions (includes Favorites link)
  └── RestaurantList (RestaurantCard components)

CategoryScreen
  ├── Category Selector
  └── Filtered Restaurant List

FavoritesScreen
  └── Favorite Items List or Empty State

RestaurantCard
  ├── Image Container with Favorite Button
  └── Restaurant Information
```

### Data Flow
```
API → Component State → Component Render
↓
Zustand Store (Favorites) → Component Re-render
```

---

## Key Components

### 1. CategoryScreen
**Location:** `src/screens/home/CategoryScreen.tsx`

**Purpose:** Allow users to browse restaurants by food category

**Key Methods:**
```typescript
// Fetch all restaurants from API
fetchRestaurants(): Promise<void>

// Filter restaurants by cuisine type
filterByCategory(items: any[], category: string): void

// Handle category selection/deselection
handleCategoryPress(categoryId: string): void

// Reload data
handleRefresh(): Promise<void>
```

**Props Used:**
- `navigation` - React Navigation object
- `route` - Current route parameters

**State:**
```typescript
const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
const [restaurants, setRestaurants] = useState<any[]>([])
const [filteredRestaurants, setFilteredRestaurants] = useState<any[]>([])
const [loading, setLoading] = useState(true)
const [refreshing, setRefreshing] = useState(false)
```

**API Calls:**
```typescript
const response = await getAllRestaurants()
// Returns: { restaurants: [...] }
```

### 2. FavoritesScreen
**Location:** `src/screens/home/FavoritesScreen.tsx`

**Purpose:** Display and manage user's favorite restaurants

**Key Methods:**
```typescript
// Handle restaurant navigation
handleNavigate(item: any): void

// Pull-to-refresh handler
handleRefresh(): Promise<void>

// Remove from favorites
handleRemoveFavorite(id: string): void
```

**Store Integration:**
```typescript
const { favorites, removeFavorite } = useFavoriteStore()
```

**State:**
```typescript
const [refreshing, setRefreshing] = useState(false)
```

**UI Sections:**
- Header with back button and count badge
- Empty state (when no favorites)
- Favorites list (when has items)

### 3. RestaurantCard
**Location:** `src/components/RestaurantCard.tsx`

**Purpose:** Reusable component to display restaurant information with favorite functionality

**Key Methods:**
```typescript
// Toggle favorite status
handleToggleFavorite(e: any): void
```

**Props:**
```typescript
interface Props {
  restaurant: {
    _id: string
    name: string
    rating: number
    cuisine?: string
    deliveryTime?: string
    deliveryFee?: number
    minimumOrder?: number
    image?: string
  }
  onPress?: () => void
  showFavoriteButton?: boolean
}
```

**Store Integration:**
```typescript
const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore()
```

**State:**
```typescript
const [favorite, setFavorite] = useState(isFavorite(restaurant._id))
```

---

## State Management

### Zustand Store: `useFavoriteStore`

**Location:** `src/store/favoriteStore.ts`

**Methods:**

#### `addFavorite(item: FavoriteItem)`
Adds a restaurant to favorites
```typescript
const { addFavorite } = useFavoriteStore()
addFavorite({
  id: restaurant._id,
  name: restaurant.name,
  rating: restaurant.rating,
  cuisine: restaurant.cuisine,
  type: "restaurant"
})
```

#### `removeFavorite(id: string)`
Removes a restaurant from favorites
```typescript
const { removeFavorite } = useFavoriteStore()
removeFavorite(restaurantId)
```

#### `isFavorite(id: string): boolean`
Checks if a restaurant is favorited
```typescript
const { isFavorite } = useFavoriteStore()
const isFaved = isFavorite(restaurantId)
```

#### `clearFavorites()`
Clears all favorites (rarely used)
```typescript
const { clearFavorites } = useFavoriteStore()
clearFavorites()
```

**Store Structure:**
```typescript
interface FavoriteItem {
  id: string
  name: string
  rating: number
  cuisine?: string
  imageUrl?: string
  type: "restaurant" | "dish"
}

interface FavoriteStore {
  favorites: FavoriteItem[]
  addFavorite: (item: FavoriteItem) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  clearFavorites: () => void
}
```

---

## Common Tasks

### Add a New Category
**File:** `src/constants/categories.ts`

```typescript
// Add to CATEGORIES array
{
  id: "new-category",
  name: "New Category"
}
```

The CategoryScreen will automatically show it.

### Modify Restaurant Filtering
**File:** `src/screens/home/CategoryScreen.tsx`

In `filterByCategory()`:
```typescript
const filterByCategory = (items: any[], category: string) => {
  // Modify filter logic here
  const filtered = items.filter((restaurant: any) =>
    restaurant.cuisine?.toLowerCase().includes(category.toLowerCase())
  )
  setFilteredRestaurants(filtered)
}
```

### Add Restaurant Info to Card
**File:** `src/components/RestaurantCard.tsx`

Add new display section in `infoRow`:
```typescript
{newProperty && (
  <View style={styles.infoItem}>
    <Ionicons name="icon-name" size={14} color={COLORS.textMuted} />
    <Text style={styles.infoText}>{newProperty}</Text>
  </View>
)}
```

### Change Favorite Behavior
**File:** `src/components/RestaurantCard.tsx`

Modify `handleToggleFavorite()`:
```typescript
const handleToggleFavorite = (e: any) => {
  e.stopPropagation()
  // Add custom logic here
  setFavorite(!favorite)
  // ...
}
```

### Update Navigation
**File:** `src/navigations/AppNavigator.tsx`

Add new route:
```typescript
<Stack.Screen
  name="NewRoute"
  component={NewComponent}
  options={{ headerShown: false }}
/>
```

---

## Debugging Guide

### Check Favorites Store
```typescript
import { useFavoriteStore } from "../store/favoriteStore"

// In component
useEffect(() => {
  const state = useFavoriteStore.getState()
  console.log("Current favorites:", state.favorites)
}, [])
```

### Monitor API Calls
**File:** `src/services/apiClient.ts`

Already has logging:
```
📤 [REQUEST] GET /api/restaurants/all
✅ [RESPONSE] GET /api/restaurants/all
❌ [ERROR] GET /api/restaurants/all
```

### Debug Category Filtering
```typescript
// Add to CategoryScreen
console.log("Filtering by:", selectedCategory)
console.log("Before filter:", restaurants.length)
console.log("After filter:", filteredRestaurants.length)
```

### Test Favorite Toggle
```typescript
// Add to RestaurantCard
const handleToggleFavorite = (e: any) => {
  console.log("Current favorite state:", favorite)
  console.log("Store has item?:", isFavorite(restaurant._id))
  // ... toggle logic
  console.log("New favorite state:", !favorite)
}
```

### Check Navigation Issues
```typescript
useEffect(() => {
  console.log("Navigation available:", !!navigation)
  console.log("Current route:", route.name)
}, [])
```

---

## Performance Tips

### 1. Optimize FlatList
```typescript
// Good practices already implemented:
<FlatList
  data={data}
  keyExtractor={(item) => item._id}  // ✅ Unique keys
  showsVerticalScrollIndicator={false}  // ✅ Performance
  scrollEnabled={true}
  renderItem={...}  // ✅ Optimized
/>
```

### 2. Use Selective Store Selectors
```typescript
// Good - only subscribes to what's needed
const isFavorite = useFavoriteStore((state) =>
  state.isFavorite
)

// Avoid - subscribes to entire store
const store = useFavoriteStore()
```

### 3. Memoize Components
```typescript
// Good for rendering expensive RestaurantCards
const RestaurantCardMemo = React.memo(RestaurantCard, (prev, next) => {
  return prev.restaurant._id === next.restaurant._id
})
```

### 4. Implement Pagination
```typescript
// For large restaurant lists
const [page, setPage] = useState(1)
const PAGE_SIZE = 20

const paginatedRestaurants = filteredRestaurants.slice(0, page * PAGE_SIZE)
```

### 5. Cache API Responses
```typescript
const restaurantCache = useRef<any>(null)

const fetchRestaurants = async () => {
  if (restaurantCache.current) {
    setRestaurants(restaurantCache.current)
  } else {
    const response = await getAllRestaurants()
    restaurantCache.current = response.restaurants
    setRestaurants(response.restaurants)
  }
}
```

---

## Testing Guide

### Unit Testing RestaurantCard
```typescript
import { render } from '@testing-library/react-native'
import RestaurantCard from '../RestaurantCard'

test('renders restaurant name', () => {
  const restaurant = {
    _id: '1',
    name: 'Test Restaurant',
    rating: 4.5,
    cuisine: 'Italian'
  }
  
  const { getByText } = render(
    <RestaurantCard restaurant={restaurant} />
  )
  
  expect(getByText('Test Restaurant')).toBeTruthy()
})
```

### Testing Category Filter
```typescript
describe('CategoryScreen filtering', () => {
  test('filters restaurants by cuisine', () => {
    const restaurants = [
      { _id: '1', cuisine: 'Pizza' },
      { _id: '2', cuisine: 'Burger' }
    ]
    
    const filtered = restaurants.filter(r =>
      r.cuisine.toLowerCase().includes('pizza')
    )
    
    expect(filtered).toHaveLength(1)
    expect(filtered[0]._id).toBe('1')
  })
})
```

### Testing Favorites Store
```typescript
import { useFavoriteStore } from '../store/favoriteStore'

test('adds favorite to store', () => {
  const store = useFavoriteStore.getState()
  const item = { id: '1', name: 'Test', rating: 4.5, type: 'restaurant' }
  
  store.addFavorite(item)
  
  expect(store.favorites).toHaveLength(1)
  expect(store.isFavorite('1')).toBe(true)
})
```

---

## Troubleshooting

### Issue: Favorites not saving
**Solution:** 
- Check Zustand store is properly initialized
- Verify `useFavoriteStore` import is correct
- Check browser console for errors
- Add console logs to `handleToggleFavorite()`

### Issue: Categories not filtering
**Solution:**
- Check `restaurant.cuisine` field exists
- Verify filtering logic matches data structure
- Check `selectedCategory` is being set
- Add logging to `filterByCategory()`

### Issue: Navigation not working
**Solution:**
- Verify route name exists in AppNavigator
- Check params are passed correctly
- Verify navigation object is available
- Check for navigation loop

### Issue: Slow list rendering
**Solution:**
- Implement pagination
- Use `React.memo()` on RestaurantCard
- Optimize FlatList props
- Check for unnecessary re-renders

### Issue: Heart icon not updating
**Solution:**
- Check `favorite` state is updated
- Verify Zustand store methods work
- Check `stopPropagation()` is called
- Add logging to favorite toggle

### Issue: API calls failing
**Solution:**
- Check backend is running
- Verify endpoint URL is correct
- Check network connection
- Review apiClient.ts error handling
- Check API response format

### Issue: Empty state not showing
**Solution:**
- Check conditional rendering logic
- Verify favorites array is truly empty
- Check data loading state
- Review component structure

---

## Best Practices

### 1. Always use TypeScript types
```typescript
// Good
const handlePress = (item: Restaurant): void => { }

// Avoid
const handlePress = (item) => { }
```

### 2. Keep components small
- CategoryScreen: ~280 lines ✅
- FavoritesScreen: ~150 lines ✅
- RestaurantCard: ~180 lines ✅

### 3. Use meaningful variable names
```typescript
// Good
const [filteredRestaurants, setFilteredRestaurants] = useState([])

// Avoid
const [items, setItems] = useState([])
```

### 4. Handle errors gracefully
```typescript
try {
  // operation
} catch (error) {
  console.error("Descriptive error message:", error)
  // Show user-friendly error
}
```

### 5. Optimize re-renders
```typescript
// Use selective subscription
const { isFavorite } = useFavoriteStore((state) => ({
  isFavorite: state.isFavorite
}))
```

---

## Code Review Checklist

When reviewing changes to these components:

- [ ] TypeScript types are correct
- [ ] Props are typed with interfaces
- [ ] Error handling is implemented
- [ ] Console logs are cleaned up
- [ ] Performance is acceptable
- [ ] No unnecessary re-renders
- [ ] Styling is consistent
- [ ] Navigation paths work
- [ ] Accessibility is maintained
- [ ] Tests pass

---

## Resources

### Files to Know
- `src/screens/home/CategoryScreen.tsx` - Category browsing
- `src/screens/home/FavoritesScreen.tsx` - Favorites management
- `src/components/RestaurantCard.tsx` - Restaurant display
- `src/store/favoriteStore.ts` - Favorites state
- `src/services/restaurantService.ts` - API calls
- `src/navigations/AppNavigator.tsx` - Routing

### External Resources
- React Navigation: https://reactnavigation.org/
- Zustand: https://zustand-demo.vercel.app/
- React Native FlatList: https://reactnative.dev/docs/flatlist
- TypeScript: https://www.typescriptlang.org/

### Internal Documentation
- See `FEATURES_IMPLEMENTED.md` for feature details
- See `ARCHITECTURE_DIAGRAM.md` for system design
- See `QUICK_REFERENCE.md` for code snippets

---

## Maintenance Schedule

### Weekly
- Monitor error logs
- Check user feedback
- Review performance metrics

### Monthly
- Review dependencies
- Check for security updates
- Analyze user behavior

### Quarterly
- Major feature reviews
- Performance optimization
- Architecture assessment

---

## Future Enhancement Ideas

1. **Backend Persistence**
   - Save favorites to user account
   - Sync across devices
   - Cross-platform availability

2. **Advanced Features**
   - Favorite collections/lists
   - Share favorites with friends
   - Favorite recommendations
   - Analytics on popular items

3. **Performance**
   - Image caching
   - API response caching
   - Pagination implementation
   - Skeleton loading

4. **UX Improvements**
   - Smooth animations
   - Gesture controls
   - Haptic feedback
   - Toast notifications

---

## Contact & Support

For questions about these components:
1. Check this guide first
2. Review code comments
3. Check documentation files
4. Consult team members
5. Review git history

---

## Changelog

### Version 1.0 (Initial Release)
- ✅ CategoryScreen implementation
- ✅ FavoritesScreen enhancement
- ✅ RestaurantCard upgrade
- ✅ Navigation setup
- ✅ Documentation

---

Last Updated: February 14, 2026
Maintained by: Development Team
