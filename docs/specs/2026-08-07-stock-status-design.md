# Stock Status Display Design

## Overview
A lightweight update to the existing `StockBadge` component to explicitly communicate the "Out of Stock" (Agotado) state, ensuring users can instantly identify depleted inventory without having to interpret the number '0'.

## UI / UX Design
- **Current Behavior**: The badge simply shows "⚠ 0 und." in a light red container.
- **Proposed Behavior**: 
  - **Agotado (Out of Stock)**: When `quantity === 0`, the badge will display the text **"Agotado (0)"**. To ensure it stands out, we will intensify the red styling slightly (`bg-danger/20 text-danger border border-danger/30 font-semibold`) and possibly add an icon (like a cross or alert circle) to differentiate it further from the "Low Stock" warning.
  - **Bajo Stock (Low Stock)**: When `0 < quantity < 5`, it will display "⚠ [N] und." in warning/orange colors.
  - **En Stock (Available)**: When `quantity >= 5`, it will display "[N] und." in success/green colors.

## Implementation Steps
1. In `app/products/page.tsx`, locate the `StockBadge` functional component.
2. Update the `if / else` branching logic for `quantity`.
3. Extract an explicit case for `quantity === 0`.
4. Apply the new "Agotado (0)" label and enhanced CSS classes for that specific state.
