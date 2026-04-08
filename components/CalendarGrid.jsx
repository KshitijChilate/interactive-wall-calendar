import React from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isSameDay, isWithinInterval, isBefore, startOfDay
} from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({ 
  currentMonth, startDate, endDate, onDateSelect, notes 
}) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDateCalendar = startOfWeek(monthStart);
  const endDateCalendar = endOfWeek(monthEnd);

  const daysInMonth = eachDayOfInterval({
    start: startDateCalendar,
    end: endDateCalendar
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={styles.gridWrapper}>
      <header className={styles.weekDaysHeader}>
        {weekDays.map(day => (
          <div key={day} className={styles.weekDayLabel}>{day}</div>
        ))}
      </header>
      
      <div className={styles.daysGrid}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentMonth.toISOString()} 
            className={styles.daysGridInner}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {daysInMonth.map((day, idx) => {
              const isCurrentMonth = isSameMonth(day, monthStart);
              const isStart = startDate && isSameDay(day, startDate);
              const isEnd = endDate && isSameDay(day, endDate);
              const isBetween = startDate && endDate && isWithinInterval(day, { start: startDate, end: endDate }) && !isStart && !isEnd;
              const dateKey = format(day, 'yyyy-MM-dd');
              const hasNote = notes[dateKey] && notes[dateKey].trim().length > 0;
              const isToday = isSameDay(day, new Date());

              let dayClasses = [styles.day];
              if (!isCurrentMonth) dayClasses.push(styles.notCurrentMonth);
              if (isStart) dayClasses.push(styles.isStart);
              if (isEnd) dayClasses.push(styles.isEnd);
              if (isBetween) dayClasses.push(styles.isBetween);
              if (isStart && !endDate) dayClasses.push(styles.isSelected);
              if (isToday) dayClasses.push(styles.isToday);

              return (
                <div 
                  key={day.toString()} 
                  className={dayClasses.join(' ')}
                  onClick={() => onDateSelect(day)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className={styles.dayNumber}>{format(day, 'd')}</span>
                  {hasNote && <span className={styles.noteIndicator} />}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
