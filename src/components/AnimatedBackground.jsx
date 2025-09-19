"use client";
import React from 'react';
import styles from '../app/page.module.css';

export default function AnimatedBackground() {
  return (
    <>
      <div className={styles.animatedBg} aria-hidden="true">
        <div className={styles.bgGradient} />
        <div className={`${styles.bubble} ${styles.b1}`} />
        <div className={`${styles.bubble} ${styles.b2}`} />
        <div className={`${styles.bubble} ${styles.b3}`} />
      </div>
      <div className={styles.petals} aria-hidden="true">
        <div className={`${styles.petal} ${styles.p1}`} />
        <div className={`${styles.petal} ${styles.p2}`} />
        <div className={`${styles.petal} ${styles.p3}`} />
      </div>
    </>
  );
}
