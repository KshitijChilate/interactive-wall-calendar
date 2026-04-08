import React from 'react';
import Image from 'next/image';
import { getMonth } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HeroImage.module.css';

const monthPrefixes = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

export default function HeroImage({ currentMonth }) {
  const monthIndex = getMonth(currentMonth);
  const imagePrefix = monthPrefixes[monthIndex];

  return (
    <div className={styles.heroContainer}>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={imagePrefix}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.imageWrapper}
        >
          <Image 
            src={`/${imagePrefix}.png`}
            alt={`${imagePrefix} Calendar Art`}
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
