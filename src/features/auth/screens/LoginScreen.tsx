import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { Image, StyleSheet, Text } from 'react-native';

import type { AuthStackParamList } from '../../../core/navigation/types';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { Notice } from '../../../shared/components/Notice';
import { useTheme } from '../../../shared/theme';
import { FormInput } from '../components/FormInput';
import { AUTH_PHOTO } from '../authPhoto';
import { DEMO_ACCOUNT } from '../demoAccount';
import { loginSchema, type LoginValues } from '../schemas';
import { useSignIn } from '../useSignIn';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const { colors, typography } = useTheme();
  const { submit, isLoading, error } = useSignIn();
  const { control, handleSubmit, setValue } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = handleSubmit(submit);

  const signInWithDemo = () => {
    setValue('username', DEMO_ACCOUNT.username);
    setValue('password', DEMO_ACCOUNT.password);
    void onSubmit();
  };

  return (
    <FormScreen photo={AUTH_PHOTO}>
      <Image
        source={require('../../../../assets/logo.png')}
        style={styles.logo}
        accessibilityLabel="Passport logo"
      />
      <Text style={[typography.title, styles.center, { color: colors.text }]}>Passport</Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
        Sign in to explore the world
      </Text>

      {route.params?.registered ? (
        <Notice
          icon="check-circle"
          title="Account created"
          message="This is a demo app, so new accounts cannot sign in yet. Tap “Try the demo account” to continue."
        />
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
        label="Try the demo account"
        variant="link"
        icon="user-check"
        onPress={signInWithDemo}
      />
      <Button
        label="Create an account"
        variant="link"
        onPress={() => navigation.navigate('Register')}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  logo: { width: 96, height: 96, alignSelf: 'center' },
  center: { textAlign: 'center', alignSelf: 'center' },
});
