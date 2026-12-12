import { Image } from 'expo-image';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { photoSource } from '../photos';

type Props = PropsWithChildren<{
  uri: string;
  /** CSS gradient drawn over the photo so that content stays readable. */
  overlay: string;
  blur?: number;
}>;

export function PhotoBackground({ uri, overlay, blur, children }: Props) {
  return (
    <View style={styles.fill}>
      <Image
        source={photoSource(uri)}
        blurRadius={blur}
        contentFit="cover"
        style={StyleSheet.absoluteFill}
      />
      <View style={[StyleSheet.absoluteFill, { experimental_backgroundImage: overlay }]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  // Shown while the photo loads, or if there is no connection.
  fill: { flex: 1, backgroundColor: '#17406B' },
});
