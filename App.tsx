import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StripeProvider } from '@stripe/stripe-react-native';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useUserStore } from './src/store/userStore';

export default function App() {
  const initialize = useUserStore(state => state.initialize);

  useEffect(() => {
    initialize();
  }, []);

  const stripeKey = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder';

  return (
    <StripeProvider
      publishableKey={stripeKey}
      merchantIdentifier="merchant.com.velocityfitness" // Required for Apple Pay
      urlScheme="velocityfitness" // Required for 3D Secure redirect
    >
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </StripeProvider>
  );
}
