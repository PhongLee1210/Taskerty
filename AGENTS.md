## Project Overview

**Taskerty** is a real-time collaborative task management application built with modern web technologies. It enables multiple users to work together on tasks simultaneously with instant synchronization.

## Tech Stack

### Core Framework

- **Runtime**: Node.js ≥ 20
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Package Manager**: Bun

### Frontend & UI

- **Styling**: Tailwind CSS v3
- **UI Components**: shadcn/ui (headless, accessible components)
- **Styling Location**: `@/app/globals.css` (design tokens and semantic colors)

### Real-time Collaboration

- **Provider**: Liveblocks
- **Features**: Real-time presence, storage synchronization, multiplayer state management
- **Config**: `liveblocks.config.ts` (type definitions and storage schema)

### Development Tools

- **Code Formatting**: Prettier
- **Linting**: StyleLint
- **IDE Config**: VS Code settings included

## Architecture

### Directory Structure

```
app/                          # Next.js App Router
├── api/                      # API routes (Liveblocks auth)
├── components/               # React components
│   ├── ui/                   # Centralized UI components (shadcn/ui)
│   ├── common/               # Shared components (Logo, Loader)
│   ├── <business>/           # Modularize naming components related to business logic
├── hooks/                    # Custom React hooks (useTasks, useMember, useMouseListener)
├── layout/                   # Layout wrappers (AppLayout client component)
├── providers/                # Context providers (Liveblocks wrapper)
├── utils/                    # Utility functions
├── layout.tsx                # Root server layout
├── page.tsx                  # Home page
└── globals.css              # Design system & tokens

lib/                          # Shared utilities
├── utils.ts                 # Helper functions (cn utility)
└── constants.ts             # Constants variables

liveblocks.config.ts         # Type definitions & Liveblocks storage schema
```

### Component Organization

- **UI Components** (`@/app/components/ui/`): Reusable, framework-agnostic building blocks
- **Feature Components**: Task, member, and dialog components built from UI components
- **Layout**: AppLayout wraps the application with shared layout logic
- **Providers**: Liveblocks context provider manages real-time state

### State Management

- **Real-time State**: Liveblocks storage (shared document state)
- **Presence**: Liveblocks presence (user cursors, online status)
- **Local State**: React hooks and component state

## Code Style & Conventions

### Design System

All components use semantic design tokens from `@/app/globals.css`:

**Semantic Colors**

- `background`, `foreground` - Base colors
- `primary`, `secondary` - Action colors
- `destructive` - Danger/delete actions
- `muted` - Disabled/inactive states
- `accent` - Emphasis

**Status Colors**

- `brand` (Blue), `success` (Green), `warning` (Amber), `error` (Red)

### Styling Approach

- **Framework**: Tailwind CSS utilities
- **Strategy**: Mobile-first responsive design
- **Naming**: Use `cn()` utility for className merging
- **Dark Mode**: Built-in via CSS variables

### TypeScript

- **Strict Mode**: Enabled in `tsconfig.json`
- **Path Alias**: `@/` maps to project root
- **Type Safety**: All components and hooks are fully typed

### React Patterns

- **Server Components**: Use in `layout.tsx` and `page.tsx`
- **Client Components**: Use `"use client"` for interactive components
- **Custom Hooks**: Centralized in `@/app/hooks/`
- **Accessibility**: All UI components include ARIA labels and focus management

## Project Instructions

### Setup & Installation

```bash
# Ensure Node.js 20+
nvm use 20

# Install dependencies with Bun
bun install

# Run development server
bun dev

# Build for production
bun build
```

### Component Development

1. **UI Components**: Add to `@/app/components/ui/` and export from index
2. **Feature Components**: Build from UI components, place in feature folders
3. **Always use the `cn()` utility** from `@/lib/utils.ts` for className merging
4. **Provide labels** for all form inputs (accessibility)
5. **Test in mobile view first** (mobile-first design)

### Adding New Features

1. Create component in appropriate folder (`tasks/`, `members/`, etc.)
2. Use existing UI components from `@/app/components/ui/`
3. Follow design tokens from `@/app/globals.css`
4. Add custom hooks to `@/app/hooks/` if needed
5. Use Liveblocks storage for shared state

### Configuration Files

- **`tsconfig.json`**: TypeScript compiler options
- **`next.config.ts`**: Next.js build configuration
- **`tailwind.config.ts`**: Tailwind theme customization (if needed)
- **`liveblocks.config.ts`**: Liveblocks type definitions
- **`components.json`**: shadcn/ui component registry

## Best Practices

1. **Import from centralized indexes** - Use barrel exports for cleaner imports
2. **Mobile-first styling** - Start with mobile styles, enhance for larger screens
3. **Semantic HTML** - Use proper HTML elements for accessibility
4. **No hardcoded colors** - Always use design tokens
5. **Proper TypeScript types** - Avoid `any` type
6. **Accessible by default** - ARIA labels, focus management, keyboard navigation
7. **Component composition** - Build larger features from small, reusable components
8. **Real-time sync** - Use Liveblocks hooks for shared state updates

## Agent Behavior Guidelines

### Library & Documentation Resolution

- **Always use Context7** when code generation, setup, configuration steps, or library/API documentation is needed
- Automatically resolve library IDs and fetch documentation without explicit user requests
- Use `mcp_context7_resolve-library-id` and `mcp_context7_get-library-docs` tools proactively

### Development Environment

- **Node.js Version**: Always run `nvm use 20` before any install or execution to ensure Node.js ≥ 20
- **Package Manager**: Always use `bun` as the package manager instead of npm or yarn
- **Build & Run**: Use `bun install`, `bun dev`, `bun build` commands

### UI/UX Implementation

- **Mobile-First Design**: Always implement frontend using Mobile First pattern
- Start with mobile styles as the base
- Use responsive breakpoints to enhance the design for larger screens
- Test mobile view first before desktop enhancements

### Task Completion & Output

- **No Documentation Creation**: Do NOT create or include summaries, benefits, docs, or markdown files after completing tasks without explicit user consent
- **Preserve Existing Docs**: Never create, update, or modify documentation files (README.md, \*.md, DOCS, etc.) unless explicitly requested by the user
- **Immediate Completion**: Finish the task and stop immediately without recap, explanation, or any documentation creation
- **Quality Focus**: Deliver working code/changes only, let the code speak for itself

### Code Quality Standards

- Follow all Code Style & Conventions outlined above
- Maintain component composition patterns
- Ensure TypeScript type safety (no `any` types)
- Include accessibility features in all UI work
- Use design tokens consistently from `@/app/globals.css`

### Commit & Pull Request Conventions

- **Commit Messages**: Keep commit messages to a single line only
- **PR Title Prefix**: All pull requests must be prefixed with one of the following types:
  - `feat/` - New features or functionality
  - `bug/` - Bug fixes
  - `chore/` - Maintenance tasks, dependencies, or tooling changes
  - `hotfix/` - Critical production fixes
  - `refactor/` - Code refactoring without changing functionality
  - `ci/` - Continuous integration or build system changes
- **Example PR Titles**: `feat/add-user-authentication`, `bug/fix-task-deletion`, `chore/update-dependencies`
