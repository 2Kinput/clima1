"use client";
import React from 'react';
import styles from '../app/page.module.css';

export default function SearchBox({
  value,
  onChange,
  onKeyDown,
  onSearch,
  loading,
}) {
  return (
    <div>
      <div>
        <h1 className={styles.titleAnime}>Previsão do Tempo</h1>
        <h2>Veja a previsão do tempo para sua cidade</h2>
        <p style={{ marginTop: 8 }}>Digite o nome da cidade desejada no campo abaixo</p>

        <div className={styles.sparkles} aria-hidden="true">
          <span style={{ left: '10%', top: '10%' }} />
          <span style={{ left: '25%', top: '6%' }} />
          <span style={{ left: '78%', top: '12%' }} />
        </div>
      </div>

      <div className={styles.searchRow}>
        <label htmlFor="cidade-input" style={{ position: 'absolute', left: -9999 }}>
          Nome da cidade
        </label>
        <input
          id="cidade-input"
          aria-label="Nome da cidade"
          className={styles.searchInput}
          type="text"
          placeholder="Ex: São Paulo, Brasil"
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        <button className={styles.searchButton} onClick={onSearch} disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </div>
  );
}
