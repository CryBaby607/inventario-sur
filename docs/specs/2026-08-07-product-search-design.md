# Product Search Design

## Overview
A client-side search functionality for the Products page to allow users to quickly filter their inventory by typing keywords. The search filters data that is already loaded in the React state.

## Architecture & Data Flow
- **State Management**: We will introduce a new `searchQuery` state (string) in `ProductsPage`.
- **Filtering Logic**: A derived constant `filteredProducts` will be computed on each render by filtering the `products` array.
- **Matching Criteria**: The search will be case-insensitive and will check for substring matches in:
  - Product name (`name`)
  - Product description (`description`)
  - Category name (`category.name`)
- **Performance**: Since this is a client-side filter on a reasonably sized array, standard `Array.prototype.filter` is sufficient. No debouncing is strictly necessary for local state filtering unless the list grows extremely large, but React 18's automatic batching handles this gracefully.

## UI / UX Components
- **Search Input**: A standard text input using the existing `Input` component or a custom layout mimicking it.
- **Placement**: Located in the page header, right next to the "Nuevo Producto" button. On mobile, it will take up the full width below the header actions.
- **Aesthetics**: It will adhere strictly to the "Obsidian & Gold" design system (dark surface, subtle borders, gold ring on focus). We will include a `Search` icon (from Lucide React) inside the input for immediate affordance.
- **Empty State**: If the search yields no results, we will display an empty state message ("No se encontraron productos que coincidan con '...'").

## Implementation Steps
1. **Update `ProductsPage` State**: Add `const [searchQuery, setSearchQuery] = useState("")`.
2. **Compute Filtered Array**: 
   ```typescript
   const filteredProducts = products.filter(p => {
     const query = searchQuery.toLowerCase();
     return p.name.toLowerCase().includes(query) || 
            (p.description && p.description.toLowerCase().includes(query)) ||
            (p.category && p.category.name.toLowerCase().includes(query));
   });
   ```
3. **Render Search Bar**: Add the input field with a search icon to the header.
4. **Update Render Loop**: Change the map function in the Table and Cards to iterate over `filteredProducts` instead of `products`.
5. **Handle Empty Results**: Add a conditional render for when `filteredProducts.length === 0` but `products.length > 0`.
