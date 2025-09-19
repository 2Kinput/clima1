'use client';
import { useState } from "react";
import styles from "./page.module.css";

import getTempo from "../../services/dados";
import AnimatedBackground from "../../src/components/AnimatedBackground";
import LoadingOverlay from "../../src/components/LoadingOverlay";
import SearchBox from "../../src/components/SearchBox";
import ResultCard from "../../src/components/ResultCard";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    setError(null);
    if (!searchTerm || searchTerm.trim() === "") {
      setError("Por favor digite uma cidade.");
      return;
    }
    try {
      setLoading(true);
      const data = await getTempo({ cidade: searchTerm.trim() });
      setForecast(data);
    } catch (err) {
      setError(err.message || "Erro ao obter previsão.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }

  return (
    <div className={styles.page}>
      <AnimatedBackground />
      <LoadingOverlay visible={loading} />
      <main className={styles.main}>
        <div className={styles.box_pesquisa}>
          <SearchBox
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
            onSearch={handleSearch}
            loading={loading}
          />

          {error && <div className={styles.error}>{error}</div>}

          <ResultCard forecast={forecast} />
        </div>
      </main>
    </div>
  );
}
