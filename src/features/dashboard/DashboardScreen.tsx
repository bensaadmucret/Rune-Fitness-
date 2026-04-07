import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Image, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Button } from '../../components/common/Button';
import { useUserStore } from '../../store/userStore';
import { MOCK_WORKOUTS } from '../../utils/mockData';
import { useTranslation } from '../../../node_modules/react-i18next';

export const DashboardScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const { profile, user } = useUserStore();
  const isPremium = profile?.is_premium || false;

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase()
    : user?.email?.[0].toUpperCase() || 'U';

  // Pick first 2 workouts for the grid
  const featuredWorkouts = MOCK_WORKOUTS.slice(0, 2);

  const handleWorkoutPress = (workoutId: string) => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="fitness" size={24} color={COLORS.primary} />
            <Text style={styles.logoText}>RUNE</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="calendar-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatar}
              onPress={() => navigation.navigate('More')}
            >
              <Text style={styles.avatarText}>{initials}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statTitle}>{t('dashboard.your_program')}</Text>
            <ProgressBar progress={0.75} height={12} style={{ marginVertical: 8 }} />
            <Text style={styles.statLabel}>{t('dashboard.sessions_required', { count: 3, total: 4 })}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statTitle}>{t('dashboard.check_in')}</Text>
            <ProgressBar progress={0.66} color={COLORS.warning} height={12} style={{ marginVertical: 8 }} />
            <Text style={styles.statLabel}>{t('dashboard.checkin_status', { count: 2, total: 3 })}</Text>
          </View>
        </View>

        {/* Line Up Section */}
        <View style={styles.lineUpCard}>
          <Text style={styles.sectionTitle}>{t('dashboard.hows_lineup')}</Text>
          <View style={styles.pillContainer}>
            <View style={styles.pill}>
              <Ionicons name="play-circle" size={16} color={COLORS.primary} />
              <Text style={styles.pillText}>{t('dashboard.conditioning_title')}</Text>
              <Ionicons name="close" size={16} color={COLORS.text} />
            </View>
            <View style={styles.pillDark}>
              <Ionicons name="play-circle" size={16} color={COLORS.cardBackground} />
              <Text style={styles.pillTextDark}>{t('dashboard.meditation_title')}</Text>
              <Ionicons name="close" size={16} color={COLORS.cardBackground} />
            </View>
          </View>
        </View>

        {/* Workouts Grid - now from mockData */}
        <View style={styles.gridContainer}>
          {featuredWorkouts.map((workout, index) => (
            <TouchableOpacity
              key={workout.id}
              style={[styles.workoutCard, index === 0 && { marginRight: SPACING.md }]}
              activeOpacity={0.85}
              onPress={() => handleWorkoutPress(workout.id)}
            >
              <Image source={workout.image} style={styles.imagePlaceholder} resizeMode="cover" />
              <View style={styles.cardContent}>
                <View style={styles.cardTextGroup}>
                  <Text style={styles.cardTitle}>{workout.title}</Text>
                  {workout.tags.map((tag, i) => (
                    <Text key={i} style={styles.cardTag}>• {tag}</Text>
                  ))}
                </View>
                <Button
                  title={workout.isPremium && !isPremium ? t('premium.unlock_pro') : t('dashboard.start_workout')}
                  onPress={() => handleWorkoutPress(workout.id)}
                  style={styles.cardButton}
                  textStyle={styles.cardButtonText}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 45,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  logoText: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: '900',
    letterSpacing: 1,
    color: COLORS.text,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  iconBtn: {
    padding: SPACING.xs,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  statBox: {
    flex: 1,
  },
  statTitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  lineUpCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    color: COLORS.text,
  },
  pillContainer: {
    width: '100%',
    gap: SPACING.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 100,
  },
  pillText: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: '500',
  },
  pillDark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.text,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 100,
  },
  pillTextDark: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: '500',
    color: COLORS.cardBackground,
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  workoutCard: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  imagePlaceholder: {
    height: 120,
    width: '100%',
  },
  cardContent: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  cardTextGroup: {
    marginBottom: SPACING.sm,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  cardTag: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  cardButton: {
    marginTop: SPACING.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  cardButtonText: {
    fontSize: 12,
  }
});
