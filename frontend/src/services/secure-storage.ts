import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const KEYS = {
  accessToken: 'calpro.accessToken',
  refreshToken: 'calpro.refreshToken',
  onboardingSeen: 'calpro.onboardingSeen',
} as const;

const isWeb = Platform.OS === 'web';

/**
 * expo-secure-store has no web implementation (no Keychain/Keystore equivalent).
 * CalPro is mobile-first and web is out of scope (TECH_STACK.md) — this fallback
 * exists only so the web export used for dev verification doesn't hard-crash.
 */
async function getItem(key: string): Promise<string | null> {
  if (isWeb) return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  return SecureStore.getItemAsync(key);
}

async function setItem(key: string, value: string): Promise<void> {
  if (isWeb) {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteItem(key: string): Promise<void> {
  if (isWeb) {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export const secureStorage = {
  getAccessToken: () => getItem(KEYS.accessToken),
  getRefreshToken: () => getItem(KEYS.refreshToken),
  setTokens: async (accessToken: string, refreshToken: string) => {
    await setItem(KEYS.accessToken, accessToken);
    await setItem(KEYS.refreshToken, refreshToken);
  },
  clearTokens: async () => {
    await deleteItem(KEYS.accessToken);
    await deleteItem(KEYS.refreshToken);
  },
  getOnboardingSeen: async () => (await getItem(KEYS.onboardingSeen)) === 'true',
  setOnboardingSeen: () => setItem(KEYS.onboardingSeen, 'true'),
};
