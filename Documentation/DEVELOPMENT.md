# Development Guide

This guide covers everything you need to know for developing with this React Native template.

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 18.0.0 or higher
- **npm** or **yarn**: Latest stable version
- **Expo CLI**: `npm install -g @expo/cli`
- **EAS CLI**: `npm install -g @expo/eas-cli` (for builds)
- **iOS Development**: Xcode 14+ (Mac only)
- **Android Development**: Android Studio with SDK 33+

### Initial Setup

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd project-name
   npm install
   ```

2. **Environment Configuration**
   ```bash
   # Copy environment template
   cp .env.example .env.local
   
   # Edit with your settings
   nano .env.local
   ```

3. **Start Development Server**
   ```bash
   npm start
   # or
   expo start
   ```

## 🛠️ Development Workflow

### Project Structure Overview

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components
│   ├── forms/          # Form-specific components
│   └── ui/             # UI library components (Gluestack)
├── screens/            # Screen components
├── navigation/         # Navigation configuration
├── services/           # External service integrations
├── store/              # State management (Zustand)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript definitions
├── constants/          # App constants
└── config/             # Configuration files
```

### Creating New Components

#### 1. UI Components

```typescript
// components/common/MyComponent.tsx
import React from 'react';
import { View, Text } from 'react-native';

interface MyComponentProps {
  title: string;
  description?: string;
  onPress?: () => void;
}

export default function MyComponent({ 
  title, 
  description, 
  onPress 
}: MyComponentProps) {
  return (
    <View className="p-4 bg-background-50 rounded-lg">
      <Text className="text-lg font-semibold text-typography-900">
        {title}
      </Text>
      {description && (
        <Text className="text-sm text-typography-600 mt-1">
          {description}
        </Text>
      )}
    </View>
  );
}
```

#### 2. Screen Components

```typescript
// screens/MyScreen.tsx
import React from 'react';
import { ScrollView, View } from 'react-native';
import { useMyData } from '@/hooks/useMyData';
import MyComponent from '@/components/common/MyComponent';

export default function MyScreen() {
  const { data, isLoading, error } = useMyData();

  if (isLoading) return <LoadingScreen />;
  if (error) return <ErrorScreen error={error} />;

  return (
    <ScrollView className="flex-1 bg-background-0">
      <View className="p-6">
        <MyComponent 
          title="Screen Title"
          description="Screen description"
        />
      </View>
    </ScrollView>
  );
}
```

### State Management

#### Creating Zustand Stores

```typescript
// store/myStore/index.ts
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface MyState {
  data: MyData[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchData: () => Promise<void>;
  addItem: (item: MyData) => void;
  removeItem: (id: string) => void;
  clearError: () => void;
}

export const useMyStore = create<MyState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    data: [],
    isLoading: false,
    error: null,

    // Actions
    fetchData: async () => {
      set({ isLoading: true, error: null });
      try {
        const response = await myApi.getData();
        set({ data: response.data, isLoading: false });
      } catch (error) {
        set({ error: error.message, isLoading: false });
      }
    },

    addItem: (item) => {
      set((state) => ({ data: [...state.data, item] }));
    },

    removeItem: (id) => {
      set((state) => ({ 
        data: state.data.filter(item => item.id !== id) 
      }));
    },

    clearError: () => set({ error: null }),
  }))
);
```

#### Using Stores in Components

```typescript
import { useMyStore } from '@/store/myStore';

export default function MyComponent() {
  const { data, isLoading, fetchData, addItem } = useMyStore();
  
  // Use shallow comparison for multiple values
  const { data, isLoading } = useMyStore((state) => ({
    data: state.data,
    isLoading: state.isLoading,
  }));
}
```

### API Integration

#### Creating API Services

```typescript
// services/api/myService.ts
import { ApiClient } from './client';
import { MyData, CreateMyDataRequest } from '@/types/myTypes';

export const myApi = {
  // GET requests
  getData: (params?: any) => 
    ApiClient.get<MyData[]>('/my-data', { params }),
    
  getDataById: (id: string) => 
    ApiClient.get<MyData>(`/my-data/${id}`),
    
  // POST requests
  createData: (data: CreateMyDataRequest) => 
    ApiClient.post<MyData>('/my-data', data),
    
  // PUT requests
  updateData: (id: string, data: Partial<MyData>) => 
    ApiClient.put<MyData>(`/my-data/${id}`, data),
    
  // DELETE requests
  deleteData: (id: string) => 
    ApiClient.delete(`/my-data/${id}`),
};
```

#### Creating Custom Hooks

```typescript
// services/queries/myData.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { myApi } from '@/services/api/myService';
import { queryKeys } from '@/services/queries';

// Query hooks
export const useMyData = (params?: any) => {
  return useQuery({
    queryKey: queryKeys.myData.list(params || {}),
    queryFn: () => myApi.getData(params),
    select: (response) => response.data,
  });
};

export const useMyDataById = (id: string) => {
  return useQuery({
    queryKey: queryKeys.myData.detail(id),
    queryFn: () => myApi.getDataById(id),
    enabled: !!id,
    select: (response) => response.data,
  });
};

// Mutation hooks
export const useCreateMyData = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: myApi.createData,
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.myData.lists() 
      });
    },
  });
};

export const useUpdateMyData = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MyData> }) => 
      myApi.updateData(id, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(
        queryKeys.myData.detail(variables.id), 
        data
      );
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.myData.lists() 
      });
    },
  });
};
```

### Navigation

#### Adding New Screens

1. **Create the screen file in the appropriate directory**
   ```bash
   # For tab screens
   touch app/(tabs)/new-tab.tsx
   
   # For stack screens
   touch app/new-screen.tsx
   
   # For nested screens
   mkdir app/feature
   touch app/feature/screen.tsx
   ```

2. **Update navigation types if needed**
   ```typescript
   // types/navigation.ts
   export type RootStackParamList = {
     // ... existing screens
     NewScreen: { id: string };
   };
   ```

3. **Navigate to the screen**
   ```typescript
   import { router } from 'expo-router';
   
   // Navigate to screen
   router.push('/new-screen');
   
   // Navigate with params
   router.push('/feature/screen?id=123');
   
   // Replace current screen
   router.replace('/new-screen');
   ```

### Styling

#### Using Tailwind Classes

```typescript
// Basic styling
<View className="flex-1 bg-background-0 p-6">
  <Text className="text-2xl font-bold text-typography-900 mb-4">
    Title
  </Text>
</View>

// Responsive styling
<View className="p-4 sm:p-6 md:p-8">
  <Text className="text-lg sm:text-xl md:text-2xl">
    Responsive Text
  </Text>
</View>

// Dark mode styling
<View className="bg-white dark:bg-gray-800">
  <Text className="text-black dark:text-white">
    Theme-aware Text
  </Text>
</View>
```

#### Custom Styling

```typescript
// For complex styles, use StyleSheet
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  customShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
```

### Forms and Validation

#### Using React Hook Form with Zod

```typescript
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  age: z.number().min(18, 'Must be at least 18 years old'),
});

type FormData = z.infer<typeof schema>;

export default function MyForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <View>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input isInvalid={!!errors.name}>
            <InputField
              placeholder="Name"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          </Input>
        )}
      />
      {errors.name && (
        <Text className="text-error-600 text-sm mt-1">
          {errors.name.message}
        </Text>
      )}
      
      <Button onPress={handleSubmit(onSubmit)}>
        <ButtonText>Submit</ButtonText>
      </Button>
    </View>
  );
}
```

### Testing

#### Unit Testing

```typescript
// __tests__/utils/myUtil.test.ts
import { myUtil } from '@/utils/myUtil';

describe('myUtil', () => {
  it('should format data correctly', () => {
    const input = { name: 'John', age: 30 };
    const expected = 'John (30)';
    
    expect(myUtil.format(input)).toBe(expected);
  });
  
  it('should handle edge cases', () => {
    expect(myUtil.format(null)).toBe('');
    expect(myUtil.format(undefined)).toBe('');
  });
});
```

#### Component Testing

```typescript
// __tests__/components/MyComponent.test.tsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import MyComponent from '@/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <MyComponent title="Test Title" />
    );
    
    expect(getByText('Test Title')).toBeTruthy();
  });
  
  it('handles press events', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <MyComponent title="Test" onPress={onPress} />
    );
    
    fireEvent.press(getByText('Test'));
    expect(onPress).toHaveBeenCalled();
  });
});
```

### Performance Optimization

#### React.memo for Components

```typescript
import React, { memo } from 'react';

interface Props {
  data: MyData[];
  onItemPress: (id: string) => void;
}

export default memo(function MyList({ data, onItemPress }: Props) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <MyListItem 
          item={item} 
          onPress={() => onItemPress(item.id)} 
        />
      )}
    />
  );
});
```

#### useMemo and useCallback

```typescript
import React, { useMemo, useCallback } from 'react';

export default function MyComponent({ data, filter }) {
  const filteredData = useMemo(() => {
    return data.filter(item => item.category === filter);
  }, [data, filter]);
  
  const handleItemPress = useCallback((id: string) => {
    // Handle press
  }, []);
  
  return (
    <MyList data={filteredData} onItemPress={handleItemPress} />
  );
}
```

## 🔧 Development Tools

### Debugging

#### React Native Debugger
```bash
# Install React Native Debugger
brew install --cask react-native-debugger

# Enable debugging
__DEV__ && console.log('Debug info');
```

#### Flipper Integration
```typescript
// Add to your component for debugging
import { logger } from '@/utils/logger';

logger.debug('Component rendered', { props });
```

### Code Quality

#### Pre-commit Hooks
```json
// .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npm run lint
npm run type-check
npm run test
```

#### ESLint Configuration
```json
// .eslintrc.js
module.exports = {
  extends: [
    '@expo/eslint-config',
    'eslint:recommended',
    '@typescript-eslint/recommended',
  ],
  rules: {
    'no-console': 'warn',
    '@typescript-eslint/no-unused-vars': 'error',
  },
};
```

This development guide should help you be productive with the template. Remember to follow the established patterns and contribute improvements back to the template!
