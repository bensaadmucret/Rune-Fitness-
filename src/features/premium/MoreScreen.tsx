import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Platform, StatusBar, Switch, Alert, Modal, TextInput, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';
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
  const { t } = useTranslation();
  const { user, profile, stats, setPremium, signOut, updateProfile } = useUserStore();
  
  const [isEditing, setIsEditing] = React.useState(false);
  const [newName, setNewName] = React.useState(profile?.full_name || '');
  const [isSaving, setIsSaving] = React.useState(false);
  const isPremium = profile?.is_premium || false;
  const displayUser = {
    name: profile?.full_name || user?.email?.split('@')[0] || 'User',
    email: user?.email || '',
    avatarInitials: profile?.full_name 
      ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase()
      : user?.email?.[0].toUpperCase() || 'U',
    stats: stats || { workouts: 0, minutes: 0, streak: 0, best: 0 }
  };

  const handleSaveProfile = async () => {
    if (!newName.trim()) return;
    setIsSaving(true);
    try {
      await updateProfile({ full_name: newName });
      setIsEditing(false);
      Alert.alert(t('common.success'), 'Profile updated!');
    } catch (error) {
      Alert.alert(t('common.error'), 'Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePremium = () => {
    setPremium(!isPremium);
  };

  const handleLogout = () => {
    Alert.alert(
      t('common.logout'),
      t('more.logout_confirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('common.logout'), style: 'destructive', onPress: () => signOut() },
      ]
    );
  };

  const handleLanguagePress = () => {
    Alert.alert(
      t('more.language'),
      'Select Language / Choisir la langue',
      [
        { text: 'Français', onPress: () => i18n.changeLanguage('fr') },
        { text: 'English', onPress: () => i18n.changeLanguage('en') },
        { text: 'Español', onPress: () => i18n.changeLanguage('es') },
        { text: t('common.cancel'), style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.headerTitle}>{t('more.profile')}</Text>

        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{displayUser.avatarInitials}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{displayUser.name}</Text>
            <Text style={styles.userEmail}>{displayUser.email}</Text>
          </View>
          <TouchableOpacity 
            style={styles.editBtn}
            onPress={() => {
              setNewName(profile?.full_name || '');
              setIsEditing(true);
            }}
          >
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
                {isPremium ? 'Rune Pro' : t('premium.free_plan')}
              </Text>
              <Text style={[styles.subDesc, isPremium && { color: 'rgba(255,255,255,0.75)' }]}>
                {isPremium ? t('premium.unlocked') : t('premium.unlock_desc')}
              </Text>
            </View>
          </View>
          {!isPremium && (
            <View style={styles.upgradeBadge}>
              <Text style={styles.upgradeText}>{t('premium.upgrade')}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="fitness" size={22} color={COLORS.primary} />
            <Text style={styles.statNum}>{displayUser.stats.workouts}</Text>
            <Text style={styles.statLabel}>{t('more.workouts')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time" size={22} color={COLORS.warning} />
            <Text style={styles.statNum}>{displayUser.stats.minutes}</Text>
            <Text style={styles.statLabel}>{t('more.minutes')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={22} color={COLORS.error} />
            <Text style={styles.statNum}>{displayUser.stats.streak}</Text>
            <Text style={styles.statLabel}>{t('more.streak')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trophy" size={22} color="#8B5CF6" />
            <Text style={styles.statNum}>{displayUser.stats.best}</Text>
            <Text style={styles.statLabel}>{t('more.best')}</Text>
          </View>
        </View>

        {/* Settings Sections */}
        <Text style={styles.sectionTitle}>{t('more.preferences')}</Text>
        <View style={styles.settingsCard}>
          <SettingRow 
            icon="language" 
            label={t('more.language')} 
            value={i18n.language.toUpperCase()} 
            onPress={handleLanguagePress}
          />
          <SettingRow icon="moon-outline" label={t('more.dark_mode')} value="Light" />
          <SettingRow icon="notifications-outline" label={t('more.notifications')} value="On" />
          <SettingRow icon="fitness-outline" label={t('more.units')} value="Metric" />
        </View>

        {/* Profile Edit Modal */}
        <Modal
          visible={isEditing}
          transparent
          animationType="fade"
          onRequestClose={() => setIsEditing(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Modifier le profil</Text>
              
              <View style={styles.inputBox}>
                <Text style={styles.inputLabel}>Nom Complet</Text>
                <TextInput
                  style={styles.textInput}
                  value={newName}
                  onChangeText={setNewName}
                  placeholder="Votre nom"
                  placeholderTextColor={COLORS.darkGray}
                  autoFocus
                />
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={[styles.modalBtn, styles.cancelBtn]} 
                  onPress={() => setIsEditing(false)}
                >
                  <Text style={styles.cancelBtnText}>{t('common.cancel')}</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.modalBtn, styles.saveBtn]} 
                  onPress={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <ActivityIndicator size="small" color="#000" />
                  ) : (
                    <Text style={styles.saveBtnText}>{t('common.save')}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Text style={styles.sectionTitle}>{t('more.account')}</Text>
        <View style={styles.settingsCard}>
          <SettingRow icon="card-outline" label={t('more.subscription')} value={isPremium ? 'Pro' : 'Free'} />
          <SettingRow icon="shield-checkmark-outline" label={t('more.privacy')} />
          <SettingRow icon="help-circle-outline" label={t('more.help')} />
          <SettingRow icon="document-text-outline" label={t('more.terms')} />
        </View>

        {/* Dev Toggle */}
        <Text style={styles.sectionTitle}>{t('more.developer')}</Text>
        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="sparkles" size={20} color={COLORS.warning} />
              </View>
              <Text style={styles.settingLabel}>{t('more.simulate_premium')}</Text>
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
          <Text style={styles.logoutText}>{t('common.logout')}</Text>
        </TouchableOpacity>

        <Text style={styles.version}>{t('more.version')}</Text>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  modalContent: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 24,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: SPACING.xl,
    textAlign: 'center',
  },
  inputBox: {
    marginBottom: SPACING.xl,
  },
  inputLabel: {
    color: COLORS.darkGray,
    fontSize: 12,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  textInput: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: SPACING.md,
    color: '#FFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  modalBtn: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
  },
  cancelBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  saveBtnText: {
    color: '#000',
    fontWeight: 'bold',
  }
});
