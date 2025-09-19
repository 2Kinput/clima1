"use client";
import React from 'react';
import styles from '../app/page.module.css';

export default function ResultCard({ forecast }) {
  if (!forecast) return null;

  const { place, current, daily } = forecast;

  return (
    <div className={styles.result}>
      <h3 style={{ margin: 0 }}>Resultado para: {place}</h3>

      {current && (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 700 }}>{current.temperature}°C</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)' }}>
            Vento: {current.windspeed} km/h • Direção: {current.winddirection}°
          </div>
        </div>
      )}

      {daily && (
        <div style={{ marginTop: 8 }}>
          <strong>Próximos dias</strong>
          <div style={{ display: 'flex', gap: 12, marginTop: 8, overflowX: 'auto' }}>
            {daily.time && daily.time.map((t, i) => (
              <div key={t} style={{ minWidth: 120, background: 'rgba(255,255,255,0.02)', padding: 8, borderRadius: 8 }}>
                <div style={{ fontWeight: 700 }}>{t}</div>
                <div>Max: {daily.temperature_2m_max[i]}°C</div>
                <div>Min: {daily.temperature_2m_min[i]}°C</div>
                <div>Precip: {daily.precipitation_sum ? daily.precipitation_sum[i] : '-'} mm</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
