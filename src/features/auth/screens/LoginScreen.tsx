import { Feather } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch } from '../../../core/hooks';
import type { AuthStackParamList } from '../../../core/navigation/types';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useLoginMutation } from '../authApi';
import { FormInput } from '../components/FormInput';
import { loginSchema, type LoginValues } from '../schemas';
import { signIn } from '../thunks';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const { colors, typography } = useTheme();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    try {
      const { accessToken, id, username, firstName, lastName, email } =
        await login(values).unwrap();
      const user = { id, username, firstName, lastName, email };
      await dispatch(signIn({ token: accessToken, user }));
    } catch (caught) {
      setError(getErrorMessage(caught));
    }
  });

  return (
    <FormScreen>
      <Feather name="globe" size={56} color={colors.primary} style={styles.center} />
      <Text style={[typography.title, styles.center, { color: colors.text }]}>Passport</Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
        Sign in to explore the world
      </Text>

      {route.params?.registered ? (
        <Text style={[typography.body, styles.center, { color: colors.success }]}>
          Registration successful. DummyJSON does not save new accounts, so sign in with the demo
          account: emilys / emilyspass
        </Text>
      ) : null}

      <FormInput control={control} name="username" label="Username" />
      <FormInput
        control={control}
        name="password"
        label="Password"
        secureTextEntry
        onSubmitEditing={() => void onSubmit()}
      />

      {error ? (
        <Text
          accessibilityRole="alert"
          style={[typography.body, styles.center, { color: colors.danger }]}
        >
          {error}
        </Text>
      ) : null}

      <Button label="Sign in" icon="log-in" loading={isLoading} onPress={onSubmit} />
      <Button
        label="Create an account"
        variant="link"
        onPress={() => navigation.navigate('Register')}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center', alignSelf: 'center' },
});
