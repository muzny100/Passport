import { useState } from 'react';
import { View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../core/hooks';
import { IconButton } from '../../../shared/components/IconButton';
import { useTheme } from '../../../shared/theme';
import type { CountrySummary } from '../../countries/types';
import { favouriteToggled } from '../favouritesSlice';
import { HeartBurst } from './HeartBurst';

export function FavouriteButton({ country }: { country: CountrySummary }) {
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) =>
    state.favourites.items.some((item) => item.code === country.code),
  );

  // Counts saves; a new number restarts the animation.
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    setBurst(saved ? 0 : burst + 1);
    dispatch(favouriteToggled(country));
  };

  return (
    <View>
      <IconButton
        icon="heart"
        label={`${saved ? 'Remove' : 'Add'} ${country.name} ${saved ? 'from' : 'to'} favourites`}
        color={saved ? colors.danger : colors.textMuted}
        // Feather has outline icons only, so a saved heart gets a tinted circle too.
        highlighted={saved}
        onPress={toggle}
      />
      {burst > 0 ? <HeartBurst key={burst} /> : null}
    </View>
  );
}
