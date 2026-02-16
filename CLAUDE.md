# CLAUDE.md

This file provides guidance for AI assistants working with this repository.

## Repository Overview

- **Repository**: sodameth/Test
- **Status**: React Native (Expo) project with TypeScript
- **Framework**: Expo SDK with React Navigation

## Development Workflow

### Branching

- Feature branches should be created off the default branch
- Use descriptive branch names that reflect the work being done

### Commits

- Write clear, concise commit messages
- Focus on the "why" rather than the "what"
- Keep commits atomic — one logical change per commit

### Pull Requests

- Keep PRs focused on a single concern
- Include a summary and test plan in the PR description

## Conventions

- Update this file as the project evolves: add build commands, test commands, linting rules, project structure, and coding conventions once they are established
- When adding a new technology or framework, document the relevant commands and patterns here

## Project Structure

```
src/
  navigation/
    types.ts          # Navigation type definitions
    HomeStack.tsx     # Home stack navigator (Home → Details)
    RootNavigator.tsx # Bottom tab navigator (Home, Settings)
  screens/
    HomeScreen.tsx
    DetailsScreen.tsx
    SettingsScreen.tsx
App.tsx               # Entry point with NavigationContainer
```

## Commands

- `npm start` — Start the Expo development server
- `npm run android` — Run on Android emulator/device
- `npm run ios` — Run on iOS simulator (macOS only)
- `npm run web` — Run in web browser
- `npx tsc --noEmit` — Run TypeScript type checking
