import React from "react";
import { Redirect } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { useSession } from "@/components/auth/AuthProvider";

export default function RootScreen() {
  const { isAuthenticated, authConfig, isInitialized } = useSession();

  if (!isInitialized) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const hasAuthEnabled =
    authConfig?.isPinEnabled || authConfig?.isBiometricEnabled;

  if (!hasAuthEnabled || isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/auth" />;
}
