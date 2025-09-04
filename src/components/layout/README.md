# Layout Components

This directory contains reusable layout components that provide consistent navigation and structure across different pages in the Bitwig Quest application.

## Components

### `MainLayout`

The base layout component that provides the overall page structure and background styling.

```tsx
import { MainLayout } from "@/src/components/layout";

<MainLayout className="custom-styles">
  {children}
</MainLayout>
```

**Props:**
- `children: React.ReactNode` - The page content
- `className?: string` - Optional additional CSS classes

### `NavigationHeader`

A reusable navigation header with consistent branding, character display, and navigation buttons.

```tsx
import { NavigationHeader } from "@/src/components/layout";

<NavigationHeader
  userProgress={userProgress}
  currentView="journey"
  onViewChange={setView}
  onOpenCharacterSelection={openCharacterSelection}
  title="Custom Title"
  subtitle="Custom subtitle"
/>
```

**Props:**
- `userProgress: UserProgress` - User progress data for character display
- `currentView: MainAppView` - Currently active view for highlighting nav buttons
- `onViewChange: (view: MainAppView) => void` - Navigation handler
- `onOpenCharacterSelection?: () => void` - Character selection modal handler
- `title?: string` - Custom page title (defaults to "Bitwig Mastery")
- `subtitle?: string` - Custom page subtitle (defaults to "Your path to audio production expertise")

### `PageLayout`

The complete page layout that combines `MainLayout` and `NavigationHeader` with a standard content container.

```tsx
import { PageLayout } from "@/src/components/layout";

<PageLayout
  userProgress={userProgress}
  currentView="dashboard"
  onViewChange={setView}
  onOpenCharacterSelection={openCharacterSelection}
  title="Profile & Progress"
  subtitle="Track your journey and achievements"
>
  {/* Your page content goes here */}
</PageLayout>
```

**Props:**
- All props from `NavigationHeader`
- `children: React.ReactNode` - The page content
- `className?: string` - Optional additional CSS classes for the main layout

## Usage Examples

### Basic Page with Standard Layout

```tsx
import { PageLayout } from "@/src/components/layout";

export const MyPage = ({ userProgress, onViewChange, onOpenCharacterSelection }) => {
  return (
    <PageLayout
      userProgress={userProgress}
      currentView="my-view"
      onViewChange={onViewChange}
      onOpenCharacterSelection={onOpenCharacterSelection}
      title="My Custom Page"
      subtitle="Description of what this page does"
    >
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Page Content</h2>
        <p>Your custom content here...</p>
      </div>
    </PageLayout>
  );
};
```

### Custom Layout with Just Navigation Header

```tsx
import { MainLayout, NavigationHeader } from "@/src/components/layout";

export const CustomLayoutPage = ({ userProgress, onViewChange, onOpenCharacterSelection }) => {
  return (
    <MainLayout>
      <NavigationHeader
        userProgress={userProgress}
        currentView="custom"
        onViewChange={onViewChange}
        onOpenCharacterSelection={onOpenCharacterSelection}
      />
      
      <div className="flex h-screen">
        <aside className="w-64 bg-gray-800 p-4">
          {/* Custom sidebar */}
        </aside>
        <main className="flex-1 p-6">
          {/* Custom main content */}
        </main>
      </div>
    </MainLayout>
  );
};
```

### Navigation Integration

The navigation header automatically handles:

- **Dashboard Button**: Navigates to character progress/profile view
- **Journey Button**: Navigates to the main learning journey
- **Skills Button**: Navigates to the skill tree view
- **Paths Button**: Opens character selection modal
- **Character Display**: Shows currently selected character with styling
- **Active State**: Highlights the current view button

### Styling

The layout components use:

- **Background**: Gradient from slate-900 via purple-900 to slate-900
- **Navigation**: Gray-800 background with blue accent for active states
- **Content Area**: Max width of 4xl (1152px) with centered layout
- **Typography**: Consistent text sizing and gray color palette

### Integration with Existing Pages

Current pages that have been updated to use these layouts:

1. **LearningJourney**: Uses `PageLayout` with "journey" as current view
2. **CharacterDashboard**: Uses `PageLayout` with "dashboard" as current view  
3. **CharacterSkillMap**: Uses `PageLayout` with "skill-map" as current view

### Adding New Views

To add a new view that uses these layouts:

1. Import the appropriate layout component
2. Pass the required props (userProgress, currentView, onViewChange, etc.)
3. Add your view to the `MainAppView` type if it's a new navigation destination
4. Update the navigation items in `NavigationHeader.tsx` if you want a dedicated button

### Benefits

- **Consistency**: All pages have the same navigation and branding
- **Maintainability**: Navigation changes only need to be made in one place
- **Flexibility**: Can use full `PageLayout` or compose individual components
- **Reusability**: Easy to create new pages with consistent structure
- **Responsive**: Built-in responsive design for different screen sizes