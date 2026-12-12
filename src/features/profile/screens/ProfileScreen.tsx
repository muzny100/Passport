import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../core/hooks';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { useTheme } from '../../../shared/theme';
import { signOut } from '../../auth/thunks';

export function ProfileScreen() {
  const { colors, typography } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <FormScreen edges={['left', 'right']}>
      <Feather name="user" size={56} color={colors.primary} style={styles.center} />
      <Text style={[typography.heading, styles.center, { color: colors.text }]}>
        {user?.firstName} {user?.lastName}
      </Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
        @{user?.username}
        {'\n'}
        {user?.email}
      </Text>
      <Button label="Log out" icon="log-out" variant="danger" onPress={() => dispatch(signOut())} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center', alignSelf: 'center' },
});
