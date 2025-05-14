import { Stack } from "expo-router";
import { tokenCache } from '@/cache'
import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo'
import { UserDetailContext } from './../context/UserDetailContext'
import { useState } from "react";

export default function RootLayout() {

  const [userDetail,setUserDetail]=useState();

  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY

  if (!publishableKey) {
    throw new Error(
      'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env',
    )
  }
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <UserDetailContext.Provider value={{userDetail,setUserDetail}}>
          <Stack screenOptions={{
            headerShown: false
          }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="login/index" options={{ headerShown: false }} />
          </Stack>
        </UserDetailContext.Provider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
