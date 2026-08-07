# Edit & Delete Products Design

## Overview
This document outlines the design for allowing users to edit and delete products directly from the inventory list, adhering to the "Obsidian & Gold" aesthetic.

## Architecture & Data Flow

### 1. API Endpoints
We will create a new dynamic route `app/api/products/[id]/route.ts` handling:
- **PUT**: To update a product's details (name, description, price, quantity, categoryId). It will use Zod for validation.
- **DELETE**: To remove a product from the database by its ID.

### 2. Frontend State Management
In `app/products/page.tsx`:
- **Editing**: We will introduce `editingProduct` state. When a user clicks "Editar", this state is set to the selected product. The existing "Nuevo Producto" modal will be reused. The modal title will dynamically change to "Editar Producto" when `editingProduct` is set, and the form will be pre-filled. On close, it resets to `null`.
- **Deleting**: We will introduce `productToDelete` state. Clicking "Eliminar" opens a confirmation modal (to prevent accidental data loss). Confirming sends a DELETE request.
- **Dropdown Menu**: We will manage the visibility of the three-dot action menus via an `openDropdownId` state (stores the ID of the product whose menu is open).

## UI / UX Components

### Dropdown Menu (Acciones)
- A three-dot icon (`MoreVertical`) at the end of each table row and mobile card.
- Clicking it toggles a small popup menu.
- The popup will have an Obsidian aesthetic (`bg-surface-deepest`, subtle border, shadow) with two items:
  - **Editar**: (Pencil icon) Changes text to `text-text-primary`.
  - **Eliminar**: (Trash icon) Changes text to `text-danger`.

### Modal Re-use (Edit)
- The current modal works perfectly. We just inject the `editingProduct` details into `formData` when it opens.
- The `handleCreate` function will become `handleSave`, checking whether `editingProduct` is present. If yes, it calls `PUT /api/products/[id]`. If no, it calls `POST /api/products`.

### Deletion Confirmation Modal
- A new minimalist modal alerting the user: "¿Estás seguro de que deseas eliminar este producto?".
- Buttons: "Cancelar" (Secondary) and "Eliminar" (Danger variant).

## Error Handling
- The UI will block the buttons (loading state) while the API requests are pending.
- If an API request fails, the error will be logged (or shown as a toast if a system exists, but currently we rely on local state).

## Implementation Steps
1. **Create API route**: `app/api/products/[id]/route.ts` with `PUT` and `DELETE`.
2. **Update States**: Add `editingProduct`, `productToDelete`, and `openDropdownId` to `app/products/page.tsx`.
3. **Refactor Form**: Update the modal form to handle the `editingProduct` initialization and submission.
4. **Build Dropdown**: Create the three-dot menu UI for desktop rows and mobile cards.
5. **Build Delete Confirmation**: Add a simple confirmation modal.
