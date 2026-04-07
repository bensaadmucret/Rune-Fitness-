import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');

  // The mock for `call` should be a function
  Reanimated.default.call = () => {};

  return Reanimated;
});

// Avoid warning: Animated: `useNativeDriver` is not supported because the native animated module is missing
// Removed obsolete NativeAnimatedHelper mock which is no longer at the previous path in RN 0.81+
