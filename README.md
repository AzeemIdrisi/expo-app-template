# Production-Ready React Native Template

A comprehensive, production-ready React Native template built with modern
architecture and best practices. This template includes everything you need to
kickstart your next mobile application with confidence.

## 🚀 Features

- **🎨 Modern UI Components**: Pre-built Gluestack UI components with dark mode
  support
- **🔐 Secure Storage**: AsyncStorage for reliable key-value storage
- **🏪 State Management**: Zustand for simple, scalable state management
- **🌐 API Integration**: Tanstack Query (React Query) with Axios for robust
  data fetching
- **📱 Navigation**: Expo Router for file-based navigation
- **🎯 TypeScript**: Full TypeScript support for better development experience
- **🌙 Dark Mode**: Built-in dark mode support
- **📊 Production Architecture**: Industry-standard folder structure and
  patterns

## 📱 Demo Features

The template includes comprehensive demos showcasing:

- **Button Components**: All variants, sizes, and states
- **Input Fields**: Various input types with validation
- **ActionSheets**: Bottom sheets and context menus
- **Alert Dialogs**: Confirmation dialogs and alerts
- **Skeleton Loaders**: Loading states and placeholders
- **Form Controls**: Complete form examples with validation
- **API Integration**: Real-time data fetching examples
- **Storage Management**: AsyncStorage and state persistence demos

## 🏗️ Architecture

### Folder Structure

```
├── components/           # Reusable UI components
│   ├── common/          # Generic components
│   ├── forms/           # Form-specific components
│   └── ui/              # Gluestack UI components
├── screens/             # Screen components
│   ├── auth/           # Authentication screens
│   ├── home/           # Home screens
│   ├── profile/        # Profile screens
│   └── demo/           # Component demo screens
├── navigation/          # Navigation configuration
├── services/           # API services and external integrations
│   ├── api/           # API client and endpoints
│   ├── auth/          # Authentication services
│   ├── queries/       # Tanstack Query hooks and configuration
│   └── storage/       # Storage services (AsyncStorage)
├── store/             # State management (Zustand)
│   ├── authStore/     # Authentication state
│   └── globalStore/   # Global app state
├── hooks/             # Custom React hooks (non-query related)
├── utils/             # Utility functions
├── constants/         # App constants
├── types/             # TypeScript type definitions
├── config/            # Environment and app configuration
└── __tests__/         # Test files
```

### Key Technologies

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and toolchain
- **TypeScript**: Type-safe JavaScript
- **Gluestack UI**: Modern, accessible UI components
- **Zustand**: Lightweight state management
- **AsyncStorage**: Reliable persistent key-value storage
- **Tanstack Query**: Data synchronization and caching
- **Axios**: HTTP client for API requests
- **Expo Router**: File-based navigation

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd your-project-name
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 📖 Usage Guide

### State Management

The template uses Zustand for state management with two main stores:

#### Auth Store

```typescript
import { useAuthStore } from '@/store/authStore';

const { user, isAuthenticated, login, logout } = useAuthStore();
```

#### Global Store

```typescript
import { useGlobalStore } from '@/store/globalStore';

const { settings, setTheme, setNotificationSettings } = useGlobalStore();
```

### API Integration

The template includes a robust API client setup:

#### Making API Calls

```typescript
import { useCreatePost, usePosts } from '@/services/queries';

// Fetch data
const { data: posts, isLoading, error } = usePosts();

// Mutate data
const createPost = useCreatePost();
createPost.mutate({ title: 'New Post', body: 'Content' });
```

#### Custom API Services

```typescript
// services/api/your-service.ts
import { ApiClient } from './client';

export const yourApi = {
	getData: () => ApiClient.get('/your-endpoint'),
	postData: (data: any) => ApiClient.post('/your-endpoint', data),
};
```

### Storage

The template uses AsyncStorage for reliable, persistent storage:

```typescript
import { StorageService } from '@/services/storage/asyncStorage';

// Store data (async)
await StorageService.set('key', { data: 'value' });

// Retrieve data (async)
const data = await StorageService.get('key');

// Auth-specific storage (async)
await StorageService.setAuthToken('your-token');
const token = await StorageService.getAuthToken();
```

### Components

All UI components are built with Gluestack UI:

```typescript
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';

<Button action="primary" onPress={handlePress}>
  <ButtonText>Click Me</ButtonText>
</Button>

<Input>
  <InputField placeholder="Enter text" />
</Input>
```

## 🎨 Theming

The template supports light and dark themes:

```typescript
// Change theme
const { setTheme } = useGlobalStore();
setTheme('dark'); // 'light' | 'dark' | 'system'
```

Themes are automatically applied to all Gluestack UI components and stored in
AsyncStorage for persistence.

## 🔐 Authentication

The template includes a complete authentication flow:

```typescript
import { useLogin, useLogout } from '@/services/queries';

const login = useLogin();
const logout = useLogout();

// Login
login.mutate({ email: 'user@example.com', password: 'password' });

// Logout
logout.mutate();
```

Authentication state is automatically persisted using AsyncStorage and
synchronized across the app.

## 📱 Navigation

The template uses Expo Router for navigation:

```typescript
import { router } from 'expo-router';

// Navigate to screen
router.push('/profile');

// Navigate with parameters
router.push('/user/123');

// Go back
router.back();
```

## 🧪 Testing

Run tests with:

```bash
npm test
# or
yarn test
```

## 📝 Environment Configuration

Create environment-specific configuration:

```typescript
// config/env.ts
export const config = {
	API_BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com',
	APP_NAME: 'Your App Name',
	VERSION: '1.0.0',
};
```

## 🚀 Deployment

### Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both
eas build --platform all
```

### Environment Setup

1. Install EAS CLI: `npm install -g @expo/eas-cli`
2. Configure `eas.json` for your build profiles
3. Set up environment variables in Expo dashboard

## 🤝 Best Practices

### Code Organization

- Keep components small and focused
- Use custom hooks for business logic
- Implement proper error boundaries
- Follow TypeScript best practices

### Performance

- Use React Query for data caching
- Implement proper loading states
- Optimize images and assets
- Use lazy loading where appropriate

### Security

- Store sensitive data in AsyncStorage securely
- Validate all user inputs
- Implement proper authentication flows
- Use HTTPS for all API calls

### Testing

- Write unit tests for utilities and hooks
- Test component behavior and user interactions
- Mock API calls in tests
- Test different screen sizes and orientations

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Gluestack UI Documentation](https://ui.gluestack.io/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Tanstack Query Documentation](https://tanstack.com/query)
- [AsyncStorage Documentation](https://github.com/react-native-async-storage/async-storage)

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **iOS build issues**: Clean build folder in Xcode
3. **Android build issues**: Clean gradle with `cd android && ./gradlew clean`
4. **TypeScript errors**: Restart TypeScript server in your IDE

### Getting Help

- Check the [Issues](https://github.com/your-repo/issues) page
- Read the documentation for each technology used
- Join the React Native community on Discord

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file
for details.

## 🙏 Acknowledgments

- React Native team for the amazing framework
- Expo team for the excellent developer experience
- Gluestack team for the beautiful UI components
- All open source contributors who made this possible

---

**Happy coding! 🚀**
