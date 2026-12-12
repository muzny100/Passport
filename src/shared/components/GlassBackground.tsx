import type { PropsWithChildren } from 'react';

import { useTheme } from '../theme';
import { PhotoBackground } from './PhotoBackground';

const PHOTO =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/960px-Moraine_Lake_17092005.jpg';

/** A blurred landscape, so that the translucent cards on top look like frosted glass. */
export function GlassBackground({ children }: PropsWithChildren) {
  const { colors } = useTheme();

  return (
    <PhotoBackground
      uri={PHOTO}
      blur={18}
      overlay={`linear-gradient(to bottom, ${colors.wash}, ${colors.wash})`}
    >
      {children}
    </PhotoBackground>
  );
}
