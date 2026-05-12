import React, { useState } from 'react';
import {
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Gradients, Radius } from '@/constants/theme';

const { height: H, width: W } = Dimensions.get('window');
const BG = 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=85';

type Tab = 'in' | 'up';

function GoogleIcon() {
  return (
    <View style={ico.g}>
      <Text style={ico.gTxt}>G</Text>
    </View>
  );
}

function MicrosoftIcon() {
  return (
    <View style={ico.ms}>
      <View style={[ico.msQ, { backgroundColor: '#F35325' }]} />
      <View style={[ico.msQ, { backgroundColor: '#81BC06' }]} />
      <View style={[ico.msQ, { backgroundColor: '#05A6F0' }]} />
      <View style={[ico.msQ, { backgroundColor: '#FFBA08' }]} />
    </View>
  );
}

function SSOIcon() {
  return (
    <LinearGradient colors={Gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={ico.sso}>
      <View style={ico.ssoCore} />
    </LinearGradient>
  );
}

const ico = StyleSheet.create({
  g: { width: 22, height: 22, borderRadius: 4, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e5e5', alignItems: 'center', justifyContent: 'center' },
  gTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: '#4285F4', lineHeight: 16, includeFontPadding: false },
  ms: { width: 22, height: 22, flexDirection: 'row', flexWrap: 'wrap', gap: 2 },
  msQ: { width: 9, height: 9 },
  sso: { width: 22, height: 22, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  ssoCore: { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: 'rgba(255,255,255,0.85)' },
});

function OAuthBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <TouchableOpacity style={s.oBtn} activeOpacity={0.75}>
      {icon}
      <Text style={s.oBtnLbl}>{label}</Text>
      <View style={s.oArr}>
        <View style={s.oArrL} />
        <View style={s.oArrH} />
      </View>
    </TouchableOpacity>
  );
}

function Field({ placeholder, secure, onEye, eyeVis }: { placeholder: string; secure?: boolean; onEye?: () => void; eyeVis?: boolean }) {
  return (
    <View style={s.fWrap}>
      <TextInput
        style={[s.fInp, !!onEye && { paddingRight: 44 }]}
        placeholder={placeholder}
        placeholderTextColor="#c8b8c0"
        secureTextEntry={secure}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {onEye && (
        <TouchableOpacity style={s.fEye} onPress={onEye} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <View style={s.fEyeCirc} />
          {!eyeVis && <View style={s.fEyeLine} />}
        </TouchableOpacity>
      )}
    </View>
  );
}

function CTABtn({ label }: { label: string }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={{ marginTop: 2 }} onPress={() => router.replace('/(tabs)/feed')}>
      <LinearGradient colors={Gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.cta}>
        <Text style={s.ctaTxt}>{label}</Text>
        <View style={s.ctaArr}>
          <View style={s.ctaArrL} />
          <View style={s.ctaArrH} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('in');
  const [pw1, setPw1] = useState(false);
  const [pw2, setPw2] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <View style={s.root}>
      <StatusBar style="light" />
      <ImageBackground source={{ uri: BG }} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
      <LinearGradient
        colors={['rgba(114,54,82,0.68)', 'rgba(114,54,82,0.25)', 'rgba(13,13,20,0.72)', 'rgba(13,13,20,0.9)']}
        locations={[0, 0.28, 0.65, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      <KeyboardAvoidingView style={s.kav} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[s.hero, { paddingTop: insets.top + 12 }]}>
          <View style={s.logoRow}>
            <View style={s.logoOrb}><View style={s.logoOrbCore} /></View>
            <Text style={s.logoTxt}>Discovery</Text>
          </View>
          <View style={s.pill}>
            <View style={s.pillDot} />
            <Text style={s.pillTxt}>Global Research Database</Text>
          </View>
          <Text style={s.h1}>{"The world's medical\nresearch, "}<Text style={s.h1Pink}>unified.</Text></Text>
          <Text style={s.h1Sub}>Access 40M+ peer-reviewed papers, live clinical trials, and AI-powered insights.</Text>
        </View>

        <View style={s.card}>
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(248,249,251,0.97)' }]} />
          <View style={s.cardTint} />
          <ScrollView style={s.cScroll} contentContainerStyle={[s.cContent, { paddingBottom: insets.bottom + 20 }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} bounces={false}>
            <View style={s.hTag}>
              <View style={s.hTagDot} />
              <Text style={s.hTagTxt}>Secure Access</Text>
            </View>
            <Text style={s.hTitle}>{tab === 'in' ? 'Welcome back' : 'Join Discovery'}</Text>
            <Text style={s.hSub}>{tab === 'in' ? 'Sign in to your Discovery account' : 'Create your free research account'}</Text>

            <View style={s.tabTrack}>
              {(['in', 'up'] as Tab[]).map((t) => {
                const active = tab === t;
                const lbl = t === 'in' ? 'Sign In' : 'Create Account';
                return (
                  <TouchableOpacity key={t} style={s.tabItem} onPress={() => setTab(t)} activeOpacity={0.8}>
                    {active ? (
                      <LinearGradient colors={Gradients.primary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.tabOn}>
                        <Text style={s.tabOnTxt}>{lbl}</Text>
                      </LinearGradient>
                    ) : (
                      <View style={s.tabOff}><Text style={s.tabOffTxt}>{lbl}</Text></View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <OAuthBtn icon={<GoogleIcon />} label={tab === 'in' ? 'Continue with Google' : 'Sign up with Google'} />
            <OAuthBtn icon={<MicrosoftIcon />} label={tab === 'in' ? 'Continue with Microsoft' : 'Sign up with Microsoft'} />
            {tab === 'in' && <OAuthBtn icon={<SSOIcon />} label="Institution SSO" />}

            <View style={s.div}>
              <View style={s.divL} />
              <Text style={s.divTxt}>or email</Text>
              <View style={s.divL} />
            </View>

            {tab === 'in' ? (
              <>
                <Field placeholder="Work or institutional email" />
                <Field placeholder="Password" secure={!pw1} onEye={() => setPw1((v) => !v)} eyeVis={pw1} />
                <TouchableOpacity style={s.forgot} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Text style={s.forgotTxt}>Forgot password?</Text>
                </TouchableOpacity>
                <CTABtn label="Sign In to Discovery" />
              </>
            ) : (
              <>
                <View style={s.twoCol}>
                  <View style={s.half}><Field placeholder="First name" /></View>
                  <View style={s.half}><Field placeholder="Last name" /></View>
                </View>
                <Field placeholder="Institutional email" />
                <Field placeholder="Institution / Hospital" />
                <Field placeholder="Create password" secure={!pw2} onEye={() => setPw2((v) => !v)} eyeVis={pw2} />
                <View style={s.terms}>
                  <TouchableOpacity style={[s.chk, agreed && s.chkOn]} onPress={() => setAgreed((v) => !v)}>
                    {agreed && (<><View style={s.ck1} /><View style={s.ck2} /></>)}
                  </TouchableOpacity>
                  <Text style={s.termsTxt}>
                    {'I agree to the '}
                    <Text style={s.termsLink}>Terms of Service</Text>
                    {' and '}
                    <Text style={s.termsLink}>Privacy Policy</Text>
                    {' governing access to research data'}
                  </Text>
                </View>
                <CTABtn label="Create Research Account" />
              </>
            )}

            <View style={s.trust}>
              {(['HIPAA', 'SOC 2', 'E2E Encrypted'] as const).map((item, i, arr) => (
                <React.Fragment key={item}>
                  <View style={s.trustChip}>
                    <View style={s.trustIco} />
                    <Text style={s.trustTxt}>{item}</Text>
                  </View>
                  {i < arr.length - 1 && <View style={s.trustSep} />}
                </React.Fragment>
              ))}
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0d0d14' },
  kav: { flex: 1 },
  hero: { flex: 1, paddingHorizontal: 26, paddingBottom: 16, gap: 6, justifyContent: 'flex-end' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  logoOrb: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  logoOrbCore: { width: 18, height: 18, borderRadius: 9, borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.85)' },
  logoTxt: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: '#ffffff', letterSpacing: -0.4 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.13)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', paddingVertical: 5, paddingHorizontal: 12, borderRadius: Radius.full, marginBottom: 2 },
  pillDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffb0d0' },
  pillTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 10, color: 'rgba(255,255,255,0.88)', letterSpacing: 0.8, textTransform: 'uppercase' as const },
  h1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 30, color: '#ffffff', lineHeight: 36, letterSpacing: -0.5 },
  h1Pink: { color: '#ffb0d0' },
  h1Sub: { fontFamily: 'Inter_500Medium', fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 20, maxWidth: W * 0.8 },
  card: { borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', backgroundColor: 'rgba(248,249,251,0.8)', height: H * 0.62 },
  cardTint: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.52)' },
  cScroll: { flex: 1 },
  cContent: { padding: 26, gap: 10 },
  hTag: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  hTagDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.secondary },
  hTagTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 10, color: Colors.secondary, letterSpacing: 1, textTransform: 'uppercase' as const },
  hTitle: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: Colors.primary, lineHeight: 30, letterSpacing: -0.3 },
  hSub: { fontFamily: 'Inter_500Medium', fontSize: 13, color: Colors.textSecondary },
  tabTrack: { flexDirection: 'row', backgroundColor: 'rgba(237,238,240,0.75)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.55)', borderRadius: 13, padding: 4, marginTop: 6, marginBottom: 2 },
  tabItem: { flex: 1, borderRadius: 9, overflow: 'hidden' },
  tabOn: { paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  tabOnTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: '#ffffff' },
  tabOff: { paddingVertical: 10, alignItems: 'center' },
  tabOffTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: Colors.textSecondary },
  oBtn: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 13, paddingHorizontal: 14, borderRadius: 13, borderWidth: 1, borderColor: 'rgba(255,255,255,0.58)', backgroundColor: 'rgba(255,255,255,0.78)', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  oBtnLbl: { flex: 1, fontFamily: 'Inter_600SemiBold', fontSize: 14, color: Colors.textPrimary },
  oArr: { flexDirection: 'row', alignItems: 'center' },
  oArrL: { width: 10, height: 1.5, backgroundColor: '#ccc', borderRadius: 1 },
  oArrH: { width: 5, height: 5, borderTopWidth: 1.5, borderRightWidth: 1.5, borderColor: '#ccc', transform: [{ rotate: '45deg' }], marginLeft: -2.5 },
  div: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 2 },
  divL: { flex: 1, height: 1, backgroundColor: 'rgba(131,115,120,0.18)' },
  divTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: '#ccc', textTransform: 'uppercase' as const, letterSpacing: 0.6 },
  fWrap: { position: 'relative' },
  fInp: { backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.58)', borderRadius: 13, paddingVertical: 13, paddingHorizontal: 14, fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.textPrimary, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1 },
  fEye: { position: 'absolute', right: 13, top: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', width: 28 },
  fEyeCirc: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.8, borderColor: '#c8b8c0' },
  fEyeLine: { position: 'absolute', width: 18, height: 1.8, backgroundColor: '#c8b8c0', borderRadius: 1, transform: [{ rotate: '45deg' }] },
  twoCol: { flexDirection: 'row', gap: 8 },
  half: { flex: 1 },
  forgot: { alignSelf: 'flex-end', marginTop: -2 },
  forgotTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: Colors.primary },
  cta: { paddingVertical: 15, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  ctaTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 15, color: '#ffffff' },
  ctaArr: { flexDirection: 'row', alignItems: 'center' },
  ctaArrL: { width: 12, height: 2, backgroundColor: '#ffffff', borderRadius: 1 },
  ctaArrH: { width: 6, height: 6, borderTopWidth: 2, borderRightWidth: 2, borderColor: '#ffffff', transform: [{ rotate: '45deg' }], marginLeft: -3 },
  terms: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  chk: { width: 20, height: 20, borderRadius: 6, borderWidth: 2, borderColor: '#d5c1c7', backgroundColor: 'rgba(255,255,255,0.72)', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 },
  chkOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  ck1: { position: 'absolute', width: 4, height: 1.8, backgroundColor: '#fff', borderRadius: 1, bottom: 6, left: 3, transform: [{ rotate: '45deg' }] },
  ck2: { position: 'absolute', width: 7, height: 1.8, backgroundColor: '#fff', borderRadius: 1, bottom: 7, right: 2, transform: [{ rotate: '-45deg' }] },
  termsTxt: { flex: 1, fontFamily: 'Inter_400Regular', fontSize: 12, color: Colors.textSecondary, lineHeight: 18 },
  termsLink: { color: Colors.primary, fontFamily: 'Inter_600SemiBold' },
  trust: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 12, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(213,193,199,0.28)' },
  trustChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  trustIco: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  trustTxt: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: '#b8aab0', letterSpacing: 0.3 },
  trustSep: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#d5c1c7' },
});
