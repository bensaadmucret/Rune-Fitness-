import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { fr, enUS, es } from 'date-fns/locale';
import i18next from 'i18next';

const getLocale = () => {
  const lang = i18next.language;
  if (lang === 'fr') return fr;
  if (lang === 'es') return es;
  return enUS;
};

export const generateCurrentWeek = (selectedDate: Date) => {
  const start = startOfWeek(selectedDate, { weekStartsOn: 1 }); // Start on Monday
  
  return Array.from({ length: 7 }).map((_, i) => {
    const date = addDays(start, i);
    return {
      day: format(date, 'eee', { locale: getLocale() }),
      num: format(date, 'dd'),
      fullDate: date,
      active: isSameDay(date, selectedDate),
    };
  });
};

export const formatDisplayDate = (date: Date) => {
  return format(date, 'dd MMMM', { locale: getLocale() });
};

export const formatMonth = (date: Date) => {
  return format(date, 'MMMM', { locale: getLocale() });
};

export const formatDateDB = (date: Date) => {
  return format(date, 'yyyy-MM-dd');
};
