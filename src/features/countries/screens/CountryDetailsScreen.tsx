import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { Image, RefreshControl, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import type { DetailsParamList } from '../../../core/navigation/types';
import { IconButton } from '../../../shared/components/IconButton';
import { Loading } from '../../../shared/components/Loading';
import { StateView } from '../../../shared/components/StateView';
import { MAX_CONTENT_WIDTH, useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { InfoRow } from '../components/InfoRow';
import { PlacesHero } from '../components/PlacesHero';
import { useGetCountryQuery } from '../countriesApi';
import { countryLink } from '../links';
import { getPlaces } from '../places';
import type { CountryDetails } from '../types';

type Props = NativeStackScreenProps<DetailsParamList, 'CountryDetails'>;

function share({ name, code }: CountryDetails) {
  const url = countryLink(code);
  // A failed or cancelled share sheet needs no message.
  Share.share({ message: `Explore ${name} on Passport: ${url}` }).catch(() => {});
}

export function CountryDetailsScreen({ navigation, route }: Props) {
  const { colors, radius, spacing, typography } = useTheme();
  const { countryCode } = route.params;
  const { data, error, isLoading, isFetching, refetch } = useGetCountryQuery(countryCode);

  useEffect(() => {
    navigation.setOptions({ title: data?.name ?? 'Country' });
  }, [navigation, data?.name]);

  if (isLoading) {
    return <Loading label="Loading country" />;
  }

  if (!data) {
    const notFound = error && 'status' in error && error.status === 404;
    return (
      <StateView
        icon={notFound ? 'map' : 'wifi-off'}
        title={notFound ? 'Country not found' : 'Could not load this country'}
        message={
          notFound ? `There is no country with code ${countryCode}.` : getErrorMessage(error)
        }
        actionLabel="Retry"
        onAction={refetch}
      />
    );
  }

  const places = getPlaces(data.code);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: spacing.md }]}
      refreshControl={
        <RefreshControl
          refreshing={isFetching}
          onRefresh={() => void refetch()}
          colors={[colors.primary]}
        />
      }
    >
      <View style={[styles.column, { gap: spacing.md }]}>
        {places.length > 0 ? (
          <PlacesHero key={data.code} places={places} />
        ) : (
          <Image source={{ uri: data.flagUrl }} resizeMode="contain" style={styles.flag} />
        )}
        <View style={[styles.titleRow, { paddingHorizontal: spacing.md }]}>
          <View style={[styles.titleText, { gap: spacing.xs }]}>
            <View style={[styles.nameRow, { gap: spacing.sm }]}>
              <Text style={[typography.title, styles.name, { color: colors.text }]}>
                {data.name}
              </Text>
              <Image
                accessibilityLabel={`Flag of ${data.name}`}
                source={{ uri: data.flagUrl }}
                style={[styles.smallFlag, { borderColor: colors.border }]}
              />
            </View>
            {data.nativeName ? (
              <Text style={[typography.body, { color: colors.textMuted }]}>{data.nativeName}</Text>
            ) : null}
          </View>
          <IconButton icon="share-2" label={`Share ${data.name}`} onPress={() => share(data)} />
          <FavouriteButton country={data} />
        </View>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.md,
              marginHorizontal: spacing.md,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <InfoRow icon="map-pin" label="Capital" value={data.capital} />
          <InfoRow icon="globe" label="Region" value={data.subregion ?? data.region} />
          <InfoRow icon="users" label="Population" value={data.population?.toLocaleString()} />
          <InfoRow
            icon="maximize"
            label="Area"
            value={data.area ? `${data.area.toLocaleString()} km²` : null}
          />
          <InfoRow icon="message-circle" label="Languages" value={data.languages.join(', ')} />
          <InfoRow icon="dollar-sign" label="Currencies" value={data.currencies.join(', ')} />
          <InfoRow icon="clock" label="Time zones" value={data.timezones.join(', ')} />
        </View>
        {error ? (
          <View style={[styles.stale, { gap: spacing.sm }]}>
            <Feather name="wifi-off" size={16} color={colors.textMuted} />
            <Text style={[typography.caption, { color: colors.textMuted }]}>
              Could not refresh. Showing saved details.
            </Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  titleText: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  name: { flexShrink: 1 },
  smallFlag: { width: 48, height: 32, borderRadius: 4, borderWidth: StyleSheet.hairlineWidth },
  content: { alignItems: 'center' },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH },
  flag: { width: '100%', aspectRatio: 1.8 },
  card: { borderWidth: 1 },
  stale: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
