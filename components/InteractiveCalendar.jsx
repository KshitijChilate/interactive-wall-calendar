"use client";

import React, { useState, useEffect } from 'react';
import { format, addMonths, subMonths, getMonth } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import HeroImage from './HeroImage';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';

import styles from './InteractiveCalendar.module.css';

// Dynamic thematic colors for each month
const monthThemes = [
  { primary: '#5E81AC', blurBg: '/jan.png' }, // Jan (Icy Blue)
  { primary: '#B48EAD', blurBg: '/feb.png' }, // Feb (Lavender)
  { primary: '#A3BE8C', blurBg: '/mar.png' }, // Mar (Soft Green)
  { primary: '#EBCB8B', blurBg: '/apr.png' }, // Apr (Peach/Yellow)
  { primary: '#8FBCBB', blurBg: '/may.png' }, // May (Emerald)
  { primary: '#88C0D0', blurBg: '/jun.png' }, // Jun (Cyan)
  { primary: '#BF616A', blurBg: '/jul.png' }, // Jul (Crimson)
  { primary: '#D08770', blurBg: '/aug.png' }, // Aug (Orange/Gold)
  { primary: '#A3BE8C', blurBg: '/sep.png' }, // Sep (Sage Green)
  { primary: '#d35400', blurBg: '/oct.png' }, // Oct (Deep Orange)
  { primary: '#4C566A', blurBg: '/nov.png' }, // Nov (Slate Grey)
  { primary: '#3B4252', blurBg: '/dec.png' }, // Dec (Navy)
];

export default function InteractiveCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [focusedDate, setFocusedDate] = useState(new Date());
  const [notes, setNotes] = useState({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedNotes = localStorage.getItem('interactiveCalendarNotes');
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.error("Failed to parse notes", e);
      }
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem('interactiveCalendarNotes', JSON.stringify(notes));
    }
  }, [notes, isClient]);

  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleDateSelect = (date) => {
    setFocusedDate(date);
    if (!startDate) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    } else {
      setStartDate(date);
      setEndDate(null);
    }
  };

  const handleUpdateNote = (key, text) => {
    const updated = { ...notes };
    if (!text.trim()) {
      delete updated[key];
    } else {
      updated[key] = text;
    }
    setNotes(updated);
  };

  if (!isClient) return null;

  const monthTheme = monthThemes[getMonth(currentMonth)];

  return (
    <div className={styles.container} style={{ '--primary': monthTheme.primary, '--primary-light': monthTheme.primary }}>
      <AnimatePresence mode="wait">
        <motion.div 
          key={monthTheme.blurBg} 
          className={styles.backgroundBlur}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          style={{ backgroundImage: `url(${monthTheme.blurBg})` }}
        />
      </AnimatePresence>

      <main className={styles.calendarApp}>
        <section className={styles.heroSection}>
          <HeroImage currentMonth={currentMonth} />
          <div className={styles.headerControls}>
            <button onClick={handlePrevMonth} className={styles.iconButton}>
              <ChevronLeft size={28} />
            </button>
            <h2 className={styles.monthTitle}>
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <button onClick={handleNextMonth} className={styles.iconButton}>
              <ChevronRight size={28} />
            </button>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.gridContainer}>
            <CalendarGrid 
              currentMonth={currentMonth}
              startDate={startDate}
              endDate={endDate}
              onDateSelect={handleDateSelect}
              notes={notes}
            />
          </div>

          <div className={styles.notesContainer}>
            <NotesPanel 
              focusedDate={focusedDate}
              currentMonth={currentMonth}
              notes={notes}
              onUpdateNote={handleUpdateNote}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
