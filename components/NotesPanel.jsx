import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { PenLine, FileText, Calendar as CalendarIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './NotesPanel.module.css';

export default function NotesPanel({ focusedDate, currentMonth, notes, onUpdateNote }) {
  const [activeTab, setActiveTab] = useState('daily'); // 'daily' or 'monthly'
  const [localText, setLocalText] = useState('');

  const dailyKey = format(focusedDate, 'yyyy-MM-dd');
  const monthlyKey = `general-${format(currentMonth, 'yyyy-MM')}`;
  
  const currentKey = activeTab === 'daily' ? dailyKey : monthlyKey;

  // Sync local text state when active tab or focused date changes
  useEffect(() => {
    setLocalText(notes[currentKey] || '');
  }, [currentKey, notes]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setLocalText(newText);
    onUpdateNote(currentKey, newText);
  };

  return (
    <div className={styles.notesWrapper}>
      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'daily' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('daily')}
        >
          <CalendarIcon size={16} />
          {format(focusedDate, 'MMM do')}
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'monthly' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('monthly')}
        >
          <FileText size={16} />
          {format(currentMonth, 'MMMM')} Notes
        </button>
      </div>

      <div className={styles.editorArea}>
        <div className={styles.header}>
          <PenLine size={18} className={styles.icon} />
          <h3 className={styles.title}>
            {activeTab === 'daily' ? `Notes for ${format(focusedDate, 'MMMM do, yyyy')}` : `General notes for ${format(currentMonth, 'MMMM')}`}
          </h3>
        </div>
        <textarea
          className={styles.textArea}
          placeholder="Jot down something important..."
          value={localText}
          onChange={handleTextChange}
        />
      </div>
    </div>
  );
}
