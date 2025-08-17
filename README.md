# React UI Assignment – InputField & DataTable

This repository implements two reusable UI components (**InputField** and **DataTable**) using **React**, **TypeScript**, **TailwindCSS**, and **Storybook**. It includes accessibility, theming, and Storybook docs with variants/states.

## 🧱 Tech Stack

- React 18 + TypeScript
- Vite
- TailwindCSS (light & dark themes via `class` strategy)
- Storybook 8 (autodocs + a11y)

## 📦 Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Start the component dev server
npm run dev

# 3) Start Storybook
npm run storybook

# 4) Production builds
npm run build            # Vite build
npm run build-storybook  # Storybook static site
```

> For dark mode in Storybook, use the toolbar theme toggle or wrap the story in a container with `className="dark"` (see `InputField.stories.tsx`).

## 🗂️ Project Structure

```
src/
  components/
    DataTable.tsx
    DataTable.stories.tsx
    InputField.tsx
    InputField.stories.tsx
    index.ts
  utils/
    classnames.ts
  App.tsx
  main.tsx
  index.css
.storybook/
  main.ts
  preview.ts
```

## ✨ Components

### 1) InputField

**Features**: label, placeholder, helper text, error message, disabled, invalid, loading, variants (filled/outlined/ghost), sizes (sm/md/lg), optional clear button, optional password toggle, light/dark support.

**Accessibility**: `label` uses `htmlFor`; input adds `aria-invalid` and `aria-describedby` for helper/error text; clear/password buttons have `aria-label`s.

**Performance**: purely controlled with minimal renders; only lightweight DOM; no heavy effects.

### 2) DataTable

**Features**: tabular display, column sorting, row selection (single/multiple), loading state, empty state. Generic component with `Column<T>` typing.

**Props**:
- `data: T[]`
- `columns: Column<T>[]`
- `loading?: boolean`
- `selectable?: boolean`
- `onRowSelect?: (rows: T[]) => void`
- `rowKey: (row: T) => string | number` (ensures stable selection)
- `selectionMode?: 'single'|'multiple'`
- `emptyMessage?: string`

**Accessibility**: semantic table roles; header `aria-sort`; row keyboard selection via **Space** / **Enter**; focus styles.

**Performance**: derived data (sorted rows, selected rows mapping) memoized with `useMemo`; sort toggling is O(n log n) on demand; selection uses `Set` for O(1) toggles. For very large tables, add virtualization (e.g., `react-window`).

## 🧪 Storybook

- Autodocs enabled (`tags: ['autodocs']`)
- Stories cover states/variants, including dark mode and selection modes
- a11y addon included

## 🚀 Deployment

- **Vercel**: deploy Vite app or Storybook static build (`npm run build-storybook` -> upload `storybook-static`)
- **Chromatic**: publish Storybook directly

## 📜 License

MIT
