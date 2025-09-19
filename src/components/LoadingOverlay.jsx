"use client";
import React from 'react';
import styles from '../app/page.module.css';

export default function LoadingOverlay({ visible }) {
  if (!visible) return null;
  return (
    <div className={styles.loadingOverlay} role="status" aria-live="polite">
      <div className={styles.loadingContent}>
        <div className={styles.weatherIcon} aria-hidden="true">
          <svg viewBox="0 0 64 64" width="72" height="72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="18" r="8" fill="#FFD166" />
            <path d="M48 36a8 8 0 00-7.54-7.99A10 10 0 0028 30a8 8 0 100 16h20z" fill="#E0E0E0" />
          </svg>
        </div>
        <div className={styles.spinner} aria-hidden="true" />
        <div style={{ color: '#fff', fontWeight: 600 }}>Buscando previsão...</div>
      </div>
    </div>
  );
}
