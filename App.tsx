import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { Alert, Button, Input, sys } from '@compsych/mobile-ui';

const { colorRoles: cr, dimensions: dim, typeScale: ts } = sys;

// Token path aliases for readability
const surface = cr.surface.surface;
const outline = cr.outline;
const primary = cr.accent.primary;

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isFormValid = email.trim().length > 0 && password.length > 0;

  async function handleSignIn() {
    if (!isFormValid) return;
    setError(null);
    setLoading(true);

    // Simulate a network call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);

    // Demo: only accept a specific credential so the POC shows both states
    if (email.toLowerCase() === 'demo@compsych.com' && password === 'demo1234') {
      setError(null);
      alert('Welcome! You are now signed in.');
    } else {
      setError('The email or password you entered is incorrect. Please try again.');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Logo / Brand ─────────────────────────────── */}
        <View style={styles.brandRow}>
          <View style={styles.logoMark}>
            <Ionicons
              name="heart"
              size={28}
              color={primary.sysOnPrimary}
            />
          </View>
          <Text style={styles.brandName}>ComPsych</Text>
        </View>

        {/* ── Headline ─────────────────────────────────── */}
        <Text style={styles.heading}>Sign in</Text>
        <Text style={styles.subheading}>
          Enter your credentials to access your account.
        </Text>

        {/* ── Error alert ──────────────────────────────── */}
        {error && (
          <View style={styles.alertWrap}>
            <Alert
              variant="danger"
              title="Sign-in failed"
              description={error}
            />
          </View>
        )}

        {/* ── Form ─────────────────────────────────────── */}
        <View style={styles.form}>
          <Input
            label="Email address"
            size="lg"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            textContentType="emailAddress"
            autoComplete="email"
            invalid={!!error}
            leadingIcon={
              <Ionicons
                name="mail-outline"
                size={20}
                color={outline.sysOutline}
              />
            }
          />

          <Input
            label="Password"
            size="lg"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            textContentType="password"
            autoComplete="password"
            invalid={!!error}
            leadingIcon={
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={outline.sysOutline}
              />
            }
            trailingIcon={
              <Pressable
                onPress={() => setShowPassword((v) => !v)}
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                hitSlop={8}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={outline.sysOutline}
                />
              </Pressable>
            }
          />

          {/* ── Forgot password ──────────────────────── */}
          <Pressable
            style={styles.forgotWrap}
            accessibilityRole="link"
            accessibilityLabel="Forgot your password?"
          >
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </Pressable>

          {/* ── Submit ───────────────────────────────── */}
          <Button
            label="Sign in"
            variant="filled"
            size="lg"
            fullWidth
            loading={loading}
            disabled={!isFormValid || loading}
            onPress={handleSignIn}
          />
        </View>

        {/* ── Footer ───────────────────────────────────── */}
        <Text style={styles.footer}>
          Need help?{' '}
          <Text style={styles.footerLink}>Contact IT support</Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: surface.sysSurface,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: dim.spacing.padding.sysPadding24,
    paddingVertical: dim.spacing.padding.sysPadding48,
  },

  // Brand
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: dim.spacing.padding.sysPadding32,
    gap: dim.spacing.padding.sysPadding12,
  },
  logoMark: {
    width: 48,
    height: 48,
    borderRadius: dim.borderRadius.sysRadiusMd,
    backgroundColor: primary.sysPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontFamily: ts.headlineMedium.sysFontFamily,
    fontSize: ts.headlineMedium.sysFontSize,
    fontWeight: ts.headlineMedium.sysFontWeight as any,
    color: surface.sysOnSurface,
    letterSpacing: ts.headlineMedium.sysLetterSpacing,
  },

  // Headline
  heading: {
    fontFamily: ts.headlineLarge.sysFontFamily,
    fontSize: ts.headlineLarge.sysFontSize,
    fontWeight: ts.headlineLarge.sysFontWeight as any,
    color: surface.sysOnSurface,
    letterSpacing: ts.headlineLarge.sysLetterSpacing,
    marginBottom: dim.spacing.padding.sysPadding8,
  },
  subheading: {
    fontFamily: ts.bodyLarge.sysFontFamily,
    fontSize: ts.bodyLarge.sysFontSize,
    fontWeight: ts.bodyLarge.sysFontWeight as any,
    color: surface.sysOnSurfaceVariant,
    letterSpacing: ts.bodyLarge.sysLetterSpacing,
    marginBottom: dim.spacing.padding.sysPadding32,
  },

  // Alert
  alertWrap: {
    marginBottom: dim.spacing.padding.sysPadding20,
  },

  // Form
  form: {
    gap: dim.spacing.padding.sysPadding16,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: -dim.spacing.padding.sysPadding4,
  },
  forgotText: {
    fontFamily: ts.labelMedium.sysFontFamily,
    fontSize: ts.labelMedium.sysFontSize,
    fontWeight: ts.labelMedium.sysFontWeight as any,
    color: primary.sysPrimary,
    letterSpacing: ts.labelMedium.sysLetterSpacing,
  },

  // Footer
  footer: {
    fontFamily: ts.bodySmall.sysFontFamily,
    fontSize: ts.bodySmall.sysFontSize,
    color: surface.sysOnSurfaceVariant,
    textAlign: 'center',
    marginTop: dim.spacing.padding.sysPadding40,
  },
  footerLink: {
    color: primary.sysPrimary,
    fontWeight: ts.labelSmall.sysFontWeight as any,
  },
});
