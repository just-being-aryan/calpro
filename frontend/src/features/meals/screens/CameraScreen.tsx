import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Image as GalleryIcon, SwitchCamera, Zap, ZapOff } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text, BackButton } from '@/components/ui';
import { useTheme } from '@/theme/use-theme';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { normalizePickedImage } from '../utils/normalize-picked-image';

type Props = NativeStackScreenProps<MainStackParamList, 'Camera'>;

export function CameraScreen({ navigation }: Props) {
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const scanLinePosition = useSharedValue(0);

  useEffect(() => {
    scanLinePosition.value = withRepeat(
      withTiming(1, { duration: 2600, easing: Easing.linear }),
      -1,
      true,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scanLineStyle = useAnimatedStyle(() => ({
    top: `${8 + scanLinePosition.value * 82}%`,
  }));

  if (!permission) {
    return <View style={{ flex: 1, backgroundColor: '#060A0F' }} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text variant="h3" weight="semiBold" style={{ textAlign: 'center' }}>
          Camera access needed
        </Text>
        <Text
          variant="body"
          color="secondary"
          style={{ textAlign: 'center', marginTop: spacing.sm, marginBottom: spacing.lg }}
        >
          CalPro needs your camera to scan meals and estimate macros.
        </Text>
        <Pressable
          onPress={requestPermission}
          style={{
            backgroundColor: theme.colors.accent.primary,
            paddingHorizontal: spacing.lg,
            paddingVertical: spacing.sm,
            borderRadius: theme.radius.button,
          }}
        >
          <Text weight="semiBold" style={{ color: theme.colors.text.inverse }}>
            Grant Permission
          </Text>
        </Pressable>
      </View>
    );
  }

  async function handleCapture() {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.85 });
    if (photo?.uri) {
      navigation.navigate('ImagePreview', { imageUri: photo.uri });
    }
  }

  async function handlePickFromGallery() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]) {
      const imageUri = await normalizePickedImage(result.assets[0]);
      navigation.navigate('ImagePreview', { imageUri });
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        enableTorch={flash}
      />

      <View style={styles.topBar}>
        <BackButton light onPress={() => navigation.goBack()} />
        <Text weight="semiBold" style={{ color: '#FFFFFF' }}>
          Scan Meal
        </Text>
        <Pressable style={styles.iconButton} onPress={() => setFlash((prev) => !prev)}>
          {flash ? (
            <Zap size={16} color="#FFFFFF" strokeWidth={1.5} />
          ) : (
            <ZapOff size={16} color="#FFFFFF" strokeWidth={1.5} />
          )}
        </Pressable>
      </View>

      <View style={styles.viewfinderWrapper} pointerEvents="none">
        <View style={styles.viewfinder}>
          <View
            style={[
              styles.corner,
              styles.cornerTopLeft,
              { borderColor: theme.colors.accent.primary },
            ]}
          />
          <View
            style={[
              styles.corner,
              styles.cornerTopRight,
              { borderColor: theme.colors.accent.primary },
            ]}
          />
          <View
            style={[
              styles.corner,
              styles.cornerBottomLeft,
              { borderColor: theme.colors.accent.primary },
            ]}
          />
          <View
            style={[
              styles.corner,
              styles.cornerBottomRight,
              { borderColor: theme.colors.accent.primary },
            ]}
          />
          <Animated.View
            style={[
              styles.scanLine,
              scanLineStyle,
              { backgroundColor: theme.colors.accent.primary },
            ]}
          />
        </View>
      </View>

      <View style={styles.hintWrapper} pointerEvents="none">
        <View style={styles.hintPill}>
          <Text variant="small" style={{ color: 'rgba(255,255,255,0.7)' }} weight="medium">
            Center your meal in the frame
          </Text>
        </View>
      </View>

      <View style={styles.bottomControls}>
        <Pressable style={styles.sideButton} onPress={handlePickFromGallery}>
          <GalleryIcon size={20} color="rgba(255,255,255,0.8)" />
        </Pressable>

        <Pressable style={styles.captureButton} onPress={handleCapture}>
          <View style={styles.captureButtonInner} />
        </Pressable>

        <Pressable
          style={styles.sideButton}
          onPress={() => setFacing((prev) => (prev === 'back' ? 'front' : 'back'))}
        >
          <SwitchCamera size={20} color="rgba(255,255,255,0.8)" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060A0F',
  },
  permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    backgroundColor: '#0B0F14',
  },
  topBar: {
    position: 'absolute',
    top: 48,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    zIndex: 10,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinderWrapper: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinder: {
    width: '72%',
    aspectRatio: 1,
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
  },
  cornerTopLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 12,
  },
  cornerTopRight: {
    top: 0,
    right: 0,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: 12,
  },
  cornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: 12,
  },
  cornerBottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 12,
  },
  scanLine: {
    position: 'absolute',
    left: 12,
    right: 12,
    height: 1,
  },
  hintWrapper: {
    position: 'absolute',
    top: '58%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hintPill: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: spacing.lg,
    paddingBottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xxl,
  },
  sideButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
    backgroundColor: 'rgba(255,255,255,0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: '#0B0F14',
    backgroundColor: '#FFFFFF',
  },
});
