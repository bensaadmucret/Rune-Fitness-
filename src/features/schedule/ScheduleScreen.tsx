import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Platform, StatusBar, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common/Button';
import { useUserStore } from '../../store/userStore';
import { scheduleService, ScheduledWorkout } from '../../services/scheduleService';
import { generateCurrentWeek, formatDisplayDate, formatDateDB } from '../../utils/dateUtils';
import { MOCK_WORKOUTS } from '../../utils/mockData';
import { Alert, ActivityIndicator } from 'react-native';

export const ScheduleScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const userId = useUserStore(state => state.user?.id);
  
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [scheduledWorkouts, setScheduledWorkouts] = React.useState<ScheduledWorkout[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const weekDays = generateCurrentWeek(selectedDate);

  React.useEffect(() => {
    if (userId) {
      loadSchedule();
    }
  }, [selectedDate, userId]);

  const loadSchedule = async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const data = await scheduleService.getScheduledWorkouts(userId, formatDateDB(selectedDate));
      setScheduledWorkouts(data);
    } catch (error) {
      console.error('Error loading schedule:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSchedule = () => {
    if (!userId) {
      Alert.alert(t('common.error'), t('auth.login_required'));
      return;
    }

    // Quick selection of workouts for MVP
    const options = [
      { id: 'w1', title: 'Ultimate Dumbbell Burn' },
      { id: 'w3', title: 'HIIT Cardio Blast' },
      { id: 'w4', title: 'Sonic Meditation' },
    ];

    Alert.alert(
      t('schedule.add_btn'),
      'Choose a workout to schedule:',
      [
        ...options.map(opt => ({
          text: opt.title,
          onPress: () => scheduleWorkout(opt.id)
        })),
        { text: t('common.cancel'), style: 'cancel' }
      ]
    );
  };

  const scheduleWorkout = async (workoutId: string) => {
    if (!userId) return;
    try {
      await scheduleService.addScheduledWorkout(userId, workoutId, formatDateDB(selectedDate));
      loadSchedule();
    } catch (error) {
      console.error('Error scheduling workout:', error);
      Alert.alert(t('common.error'), 'Failed to schedule workout.');
    }
  };

  const handleSchedulePress = (workoutId: string) => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
           <Ionicons name="chevron-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.monthPill}>
           <Ionicons name="calendar-outline" size={16} color={COLORS.text} />
           <Text style={styles.monthText}>{t('schedule.october')}</Text>
        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}><Ionicons name="add" size={24} color={COLORS.text} /></TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}><Ionicons name="search" size={24} color={COLORS.text} /></TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>{t('schedule.title')}</Text>
          <Text style={styles.dateSubtitle}>{formatDisplayDate(selectedDate)}</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateSelector}>
          {weekDays.map((d, index) => (
             <View key={index} style={styles.dateCol}>
               <Text style={styles.dayStr}>{d.day}</Text>
               <TouchableOpacity 
                 onPress={() => setSelectedDate(d.fullDate)}
                 style={[
                   styles.dateCircle, 
                   d.active && styles.dateCircleActive
                 ]}
                >
                 <Text style={[styles.dateNum, d.active && { color: '#000' }]}>{d.num}</Text>
               </TouchableOpacity>
             </View>
          ))}
        </ScrollView>

        <View style={styles.scheduleHeader}>
           <Text style={styles.scheduleTitle}>{t('schedule.weekly')}</Text>
           <Text style={styles.scheduleCount}>{scheduledWorkouts.length} {t('schedule.classes')}</Text>
        </View>

        {isLoading ? (
          <ActivityIndicator color={COLORS.primary} style={{ marginTop: 20 }} />
        ) : scheduledWorkouts.length === 0 ? (
          <Text style={styles.emptyText}>No workouts scheduled for this day.</Text>
        ) : (
          scheduledWorkouts.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.scheduleCard}
              activeOpacity={0.85}
              onPress={() => handleSchedulePress(item.workout_id)}
            >
              {item.workout?.image && <Image source={item.workout.image} style={styles.cardImage} resizeMode="cover" />}
              <View style={styles.cardInfo}>
                <View style={styles.typeRow}>
                  <View style={[styles.typeBadge, { backgroundColor: COLORS.primary }]}>
                    <Text style={styles.typeText}>{item.workout?.type || 'Workout'}</Text>
                  </View>
                  <Text style={styles.durationText}>{item.workout?.duration}</Text>
                </View>
                <Text style={styles.classTitle}>{item.workout?.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.darkGray} />
            </TouchableOpacity>
          ))
        )}

      </ScrollView>

      <View style={styles.fabContainer}>
         <Button title={t('schedule.add_btn')} onPress={handleAddSchedule} style={styles.fabBtn} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  monthPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    gap: SPACING.xs,
  },
  monthText: {
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  iconBtn: {
    padding: SPACING.xs,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 150,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xl,
  },
  mainTitle: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '100',
    color: '#D1D5DB',
  },
  dateSubtitle: {
    fontWeight: 'bold',
    color: COLORS.text,
  },
  dateSelector: {
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  dateCol: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  dayStr: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  dateCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateCircleActive: {
    backgroundColor: COLORS.primary,
  },
  dateCircleWorkout: {
    borderWidth: 2,
    borderColor: COLORS.text,
  },
  dateNum: {
    fontWeight: 'bold',
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  scheduleTitle: {
    fontWeight: 'bold',
    fontSize: TYPOGRAPHY.sizes.md,
  },
  scheduleCount: {
    color: COLORS.textSecondary,
  },
  scheduleCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.md,
    borderRadius: 20,
    marginBottom: SPACING.md,
    alignItems: 'center',
  },
  cardImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    marginRight: SPACING.md,
  },
  cardInfo: {
    flex: 1,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  typeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  durationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  classTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 120, 
    width: '100%',
    paddingHorizontal: SPACING.lg,
  },
  fabBtn: {
    width: '100%',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: COLORS.textSecondary,
    fontSize: 16,
    fontStyle: 'italic',
  }
});
