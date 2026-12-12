import { Feather } from '@expo/vector-icons';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../core/hooks';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { MIN_TOUCH, useTheme } from '../../../shared/theme';
import { darkModeSet } from '../../../shared/theme/themeSlice';
import { signOut } from '../../auth/thunks';

const BALLOONS_PHOTO =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/960px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg';

export function ProfileScreen() {
  const { colors, dark, radius, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <FormScreen edges={['left', 'right']} banner={BALLOONS_PHOTO}>
      <View
        style={[styles.avatar, { backgroundColor: colors.surface, borderColor: colors.primary }]}
      >
        <Feather name="user" size={48} color={colors.primary} />
      </View>
      <Text style={[typography.heading, styles.center, { color: colors.text }]}>
        {user?.firstName} {user?.lastName}
      </Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
        @{user?.username}
        {'\n'}
        {user?.email}
      </Text>
      <View
        style={[
          styles.row,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.md,
            gap: spacing.md,
            paddingHorizontal: spacing.md,
          },
        ]}
      >
        <Feather name="moon" size={20} color={colors.primary} />
        <Text style={[typography.body, styles.label, { color: colors.text }]}>Dark mode</Text>
        <Switch
          accessibilityLabel="Dark mode"
          value={dark}
          onValueChange={(value) => {
            dispatch(darkModeSet(value));
          }}
          trackColor={{ true: colors.primary, false: colors.border }}
        />
      </View>
      <Button label="Log out" icon="log-out" variant="danger" onPress={() => dispatch(signOut())} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, minHeight: MIN_TOUCH },
  label: { flex: 1 },
  // Overlaps the bottom of the banner.
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 3,
    marginTop: -72,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { textAlign: 'center', alignSelf: 'center' },
});
