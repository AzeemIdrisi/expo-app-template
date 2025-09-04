/**
 * General app types
 */

export type ThemeMode = "light" | "dark" | "system";

export interface AppSettings {
  theme: ThemeMode;
  language: string;
  notifications: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
}

export interface GlobalState {
  isOnboarding: boolean;
  settings: AppSettings;
  networkStatus: "online" | "offline";
}

// Navigation types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Modal: { title: string; content: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Demo: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type DemoStackParamList = {
  DemoList: undefined;
  ComponentDemo: { componentName: string };
};
