import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { photoSource } from '../photos';
import { useTheme } from '../theme';

/** A photo across the top of a screen that fades into the page. */
export function Banner({ uri }: { uri: string }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.banner, { backgroundColor: colors.border }]}>
      <Image source={photoSource(uri)} contentFit="cover" style={StyleSheet.absoluteFill} />
      <View
        style={[
          styles.fade,
          {
            experimental_backgroundImage: `linear-gradient(to bottom, ${colors.background}00 0%, ${colors.background} 100%)`,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', height: 220 },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 120 },
});
