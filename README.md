# Task Manager App

A cross-platform task management application built with Expo and React Native. Manage your daily tasks with an intuitive interface that supports adding, completing, and deleting tasks with an undo feature.

## Features

- ✅ **Add Tasks** - Quickly add new tasks with a simple input field
- ✅ **Toggle Completion** - Click anywhere on a task container to mark it as completed or uncompleted
- ✅ **Delete Tasks** - Remove tasks with a single tap on the delete button
- ✅ **Undo Delete** - Accidentally deleted a task? Restore it from the deleted tasks section
- ✅ **Visual Feedback** - Completed tasks are highlighted in green, deleted tasks are shown in a separate section
- ✅ **Cross-Platform** - Runs on iOS, Android, and Web

## Tech Stack

- **Framework**: [Expo](https://expo.dev) ~54.0.30
- **UI Library**: React Native 0.81.5
- **Routing**: Expo Router 6.0.21 (file-based routing)
- **Language**: TypeScript
- **State Management**: React Hooks (useState)

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional, but recommended)

## Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:

   ```bash
   npm install
   ```

## Getting Started

### Start the Development Server

```bash
npm start
```

Or use the web-specific command:

```bash
npm run web
```

This will start the Expo development server and display a QR code in your terminal.

### Running on Different Platforms

- **Web**: Press `w` in the terminal or run `npm run web`
- **iOS Simulator**: Press `i` in the terminal or run `npm run ios`
- **Android Emulator**: Press `a` in the terminal or run `npm run android`
- **Expo Go App**: Scan the QR code with the Expo Go app on your device

## Project Structure

```
myCursorApp/
├── app/                    # Main application directory
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx     # Task Manager screen (main feature)
│   │   ├── explore.tsx   # Explore/Info screen
│   │   └── _layout.tsx   # Tab layout configuration
│   ├── _layout.tsx       # Root layout
│   └── modal.tsx         # Modal screen
├── components/            # Reusable components
├── constants/            # App constants and theme
├── hooks/                # Custom React hooks
├── assets/               # Images and static assets
├── app.json              # Expo configuration
└── package.json          # Dependencies and scripts
```

## Usage

### Adding a Task

1. Type your task in the input field at the top
2. Press the "Add" button or submit the form
3. Your task will appear in the task list below

### Completing a Task

- Click anywhere on the task container to toggle its completion status
- Completed tasks are displayed in green with "(completed)" label

### Deleting a Task

- Click the red "✕" button on the right side of any task
- The task will be moved to the "Deleted Tasks" section

### Restoring a Deleted Task

- Scroll down to the "Deleted Tasks" section
- Click the "Undo" button next to any deleted task
- The task will be restored to the main task list

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run web` - Start the web version of the app
- `npm run android` - Start on Android emulator
- `npm run ios` - Start on iOS simulator
- `npm run lint` - Run ESLint to check code quality
- `npm run reset-project` - Reset the project to a blank state

## Development

### Code Style

This project uses:
- **TypeScript** for type safety
- **ESLint** with Expo configuration for code quality
- **Prettier** (via editor settings) for code formatting

### Key Components

- **TaskManagerScreen** (`app/(tabs)/index.tsx`) - Main task management interface
  - Manages task state (active and deleted tasks)
  - Handles task operations (add, toggle, delete, undo)
  - Renders task lists with FlatList for performance

## Configuration

The app configuration is managed in `app.json`. Key settings include:

- **Platform Support**: iOS, Android, and Web
- **Routing**: File-based routing with Expo Router
- **Theme**: Automatic light/dark mode support
- **New Architecture**: Enabled for React Native

## Troubleshooting

### Browser Preview Not Working in Cursor

If the browser preview in Cursor isn't showing your app:

1. Make sure the dev server is running: `npm run web`
2. Check the terminal for the web URL (usually `http://localhost:19006` or `http://localhost:8081`)
3. Manually navigate to that URL in Cursor's browser preview
4. Ensure the server is accessible on `localhost`

### Common Issues

- **Metro bundler errors**: Try clearing the cache with `npx expo start -c`
- **Port already in use**: Change the port or stop the conflicting process
- **Module not found**: Run `npm install` again

## Learn More

- [Expo Documentation](https://docs.expo.dev/) - Learn about Expo features and APIs
- [React Native Documentation](https://reactnative.dev/) - Learn React Native fundamentals
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/) - Learn about file-based routing
- [TypeScript Documentation](https://www.typescriptlang.org/) - Learn TypeScript

## License

This project is private and not licensed for public use.

## Contributing

This is a private project. For questions or suggestions, please contact the project maintainer.
