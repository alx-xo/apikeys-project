# API Keys Management Feature

A production-ready API Keys management interface built for Speakeasy's Design Engineer take-home project.

## Overview

This project demonstrates a complete implementation of an API Keys management feature for a developer-facing product (Zombo.com API). Users can securely generate, view, and revoke API keys through an intuitive, polished interface.

## Features

### API Key Management
- **Create API Keys** - Generate new API keys with custom names via a modal dialog
- **View API Keys** - Display keys in a sortable table with key details (name, truncated key, creation date, last used)
- **Revoke API Keys** - Delete keys with inline confirmation
- **Secure Display** - Show the full API key only once during creation, then display truncated versions

### User Experience
- **Loading States** - Clear visual feedback during async operations (create/delete)
- **Real-time Updates** - Automatic table refresh after creating or deleting keys
- **Responsive Design** - Works seamlessly across desktop and mobile devices
- **Accessible** - Screen reader support and keyboard navigation
- **Empty States** - Helpful messaging when no API keys exist

### Technical Implementation
- **React Context** - Shared state management for API keys across components
- **Custom Hooks** - Modular, reusable logic for API key operations
- **IndexedDB** - Client-side persistence for API keys
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Utility-first styling with custom design tokens

## Architecture

### Component Structure
```
src/
├── components/
│   ├── ApiKeyTable.tsx          # Main table display
│   ├── CreateApiKeyButton.tsx   # Creation dialog
│   ├── DeleteApiKeyButton.tsx   # Deletion button
│   └── Settings.tsx             # Parent container
├── hooks/
│   └── useApiKey.tsx            # Context provider & hooks
├── lib/
│   └── db.ts                    # IndexedDB abstraction
├── types/
│   └── ApiKey.ts                # TypeScript types
└── ui/
    ├── Button.tsx               # Reusable button component
    ├── Dialog.tsx               # Modal dialog component
    └── InputGroup.tsx           # Form input component
```

### State Management Pattern

The project uses React Context to share API key state between sibling components:

1. **ApiKeyProvider** - Wraps the API keys section and provides shared state
2. **useApiKey** - Hook to access API keys list and loading state
3. **useCreateApiKey** - Hook to create new keys with auto-refresh
4. **useDeleteApiKey** - Hook to delete keys with auto-refresh

When a key is created or deleted, the `refetch()` function automatically updates all consuming components.

## Design Decisions

### Visual Design
- **Dark Theme** - Modern, developer-friendly aesthetic using a custom clay color palette
- **Typography** - Clear hierarchy with Inter font family
- **Iconography** - Heroicons for consistent, professional icons
- **Spacing** - Generous whitespace for improved readability

### Interaction Design
- **Modal Pattern** - Non-destructive creation flow with clear escape routes
- **Inline Actions** - Delete buttons appear on hover for reduced visual clutter
- **One-time Display** - Security best practice of showing full key only once
- **Progressive Disclosure** - Show details only when needed

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Future Enhancements

If this were a production feature, I would consider adding:

- **API Key Scopes** - Limit permissions per key
- **Expiration Dates** - Automatic key rotation
- **Rate Limiting** - Display usage limits
- **Key Regeneration** - Rotate keys without changing ID
- **Search/Filter** - For large key lists

---

*Note: This is a demo project using client-side storage. In production, API keys would be generated server-side with proper security measures.*
