import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Platform, StatusBar, Switch, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { MOCK_USER } from '../../utils/mockData';
import { useUserStore } from '../../store/userStore';

const SettingRow = ({ icon, label, value, onPress, showChevron = true }: {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  showChevron?: boolean;
}) => (
  <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.settingLeft}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon as any} size={20} color={COLORS.primary} />
      </View>
      <Text style={styles.settingLabel}>{label}</Text>
    </View>
    <View style={styles.settingRight}>
      {value && <Text style={styles.settingValue}>{value}</Text>}
      {showChevron && <Ionicons name="chevron-forward" size={18} color={COLORS.darkGray} />}
    </View>
  </TouchableOpacity>
);

export const MoreScreen = () => {
  const { user, profile, setPremium, signOut } = useUserStore();
  
  const isPremium = profile?.is_premium || false;
  const displayUser = {
    name: profile?.full_name || user?.email?.split('@')[0] || 'User',
    email: user?.email || '',
    avatarInitials: profile?.full_name 
      ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase()
      : user?.email?.[0].toUpperCase() || 'U',
    stats: MOCK_USER.stats // Keep mock stats for now until DB tracking is implemented
  };

  const handleTogglePremium = () => {
    setPremium(!isPremium);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => signOut() },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.headerTitle}>Profile</Text>

        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{displayUser.avatarInitials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{displayUser.name}</Text>
            <Text style={styles.userEmail}>{displayUser.email}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="create-outline" size={20} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        {/* Subscription Banner */}
        <TouchableOpacity
          style={[styles.subBanner, isPremium && styles.subBannerPro]}
          activeOpacity={0.85}
        >
          <View style={styles.subLeft}>
            <Ionicons
              name={isPremium ? 'diamond' : 'lock-closed'}
              size={22}
              color={isPremium ? '#FFF' : COLORS.text}
            />
            <View>
              <Text style={[styles.subTitle, isPremium && { color: '#FFF' }]}>
                {isPremium ? 'Rune Pro' : 'Free Plan'}
              </Text>
              <Text style={[styles.subDesc, isPremium && { color: 'rgba(255,255,255,0.75)' }]}>
                {isPremium ? 'All features unlocked' : 'Upgrade to unlock everything'}
              </Text>
            </View>
          </View>
          {!isPremium && (
            <View style={styles.upgradeBadge}>
              <Text style={styles.upgradeText}>Upgrade</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="fitness" size={22} color={COLORS.primary} />
            <Text style={styles.statNum}>{displayUser.stats.totalWorkouts}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={22} color={COLORS.warning} />
            <Text style={styles.statNum}>{displayUser.stats.totalMinutes}</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={22} color={COLORS.error} />
            <Text style={styles.statNum}>{displayUser.stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trophy" size={22} color="#8B5CF6" />
            <Text style={styles.statNum}>{displayUser.stats.longestStreak}</Text>
            <Text style={styles.statLabel}>Best</Text>
          </View>
        </View>

        {/* Settings Sections */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.settingsCard}>
          <SettingRow icon="language" label="Language" value="English" />
          <SettingRow icon="moon-outline" label="Dark Mode" value="Light" />
          <SettingRow icon="notifications-outline" label="Notifications" value="On" />
          <SettingRow icon="fitness-outline" label="Units" value="Metric" />
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.settingsCard}>
          <SettingRow icon="card-outline" label="Subscription" value={isPremium ? 'Pro' : 'Free'} />
          <SettingRow icon="shield-checkmark-outline" label="Privacy" />
          <SettingRow icon="help-circle-outline" label="Help & Support" />
          <SettingRow icon="document-text-outline" label="Terms of Service" />
        </View>

        {/* Dev Toggle */}
        <Text style={styles.sectionTitle}>Developer</Text>
        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="sparkles" size={20} color={COLORS.warning} />
              </View>
              <Text style={styles.settingLabel}>Simulate Premium</Text>
            </View>
            <Switch
              value={isPremium}
              onValueChange={handleTogglePremium}
              trackColor={{ true: COLORS.primary, false: COLORS.gray }}
              thumbColor="#FFF"
            />
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Rune Fitness v1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 45,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 120,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: SPACING.xl,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.lg,
    borderRadius: 20,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: '900',
    color: COLORS.text,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  userEmail: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  editBtn: {
    padding: SPACING.sm,
  },
  subBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.lg,
    borderRadius: 20,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  subBannerPro: {
    backgroundColor: COLORS.text,
    borderColor: COLORS.text,
  },
  subLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  subTitle: {
    fontWeight: 'bold',
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.text,
  },
  subDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  upgradeBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 100,
  },
  upgradeText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: COLORS.text,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  statNum: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: '900',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  settingsCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: '500',
    color: COLORS.text,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  settingValue: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textSecondary,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    marginBottom: SPACING.md,
  },
  logoutText: {
    color: COLORS.error,
    fontWeight: 'bold',
    fontSize: TYPOGRAPHY.sizes.md,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.darkGray,
  },
});
