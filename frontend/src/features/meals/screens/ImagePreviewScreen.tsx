import { View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Edit3 } from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button, BackButton } from '@/components/ui';
import { spacing } from '@/theme';
import type { MainStackParamList } from '@/navigation/MainNavigator';
import { normalizePickedImage } from '../utils/normalize-picked-image';

type Props = NativeStackScreenProps<MainStackParamList, 'ImagePreview'>;

export function ImagePreviewScreen({ route, navigation }: Props) {
  const { imageUri } = route.params;

  async function handleChooseAnother() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0]) {
      const imageUri = await normalizePickedImage(result.assets[0]);
      navigation.setParams({ imageUri });
    }
  }

  function handleContinue() {
    navigation.navigate('UploadProgress', { imageUri });
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0B0F14' }}>
      <Image source={{ uri: imageUri }} style={{ flex: 1 }} contentFit="contain" />

      <View style={{ position: 'absolute', top: 48, left: spacing.md }}>
        <BackButton light onPress={() => navigation.goBack()} />
      </View>

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: spacing.md,
          paddingBottom: spacing.xl,
          gap: spacing.sm,
        }}
      >
        <Button label="Continue" onPress={handleContinue} />
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Button
            label="Retake"
            variant="secondary"
            style={{ flex: 1 }}
            onPress={() => navigation.goBack()}
          />
          <Button
            label="Choose Another"
            variant="secondary"
            icon={Edit3}
            style={{ flex: 1 }}
            onPress={handleChooseAnother}
          />
        </View>
      </View>
    </View>
  );
}
