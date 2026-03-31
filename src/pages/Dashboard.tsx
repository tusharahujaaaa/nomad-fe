import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { getDashboard } from '../services/api';
import styles from './Dashboard.module.css';

interface DashboardData {
  safeToSpend: number;
  totalIncome: number;
  totalExpenses: number;
  savings: number;
  allocation: {
    tax: number;
    savings: number;
    spendable: number;
  };
}

const Dashboard: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const result = await getDashboard();
        setData(result);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading || !data) {
    return (
      <div className={styles.container}>
        <div className={`${styles.card} ${styles.heroCard}`}>
          <div className={styles.heroAmount}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <button 
          className={styles.themeToggle} 
          onClick={toggleTheme}
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      {/* Hero Section */}
      <section className={`${styles.card} ${styles.heroCard}`}>
        <span className={styles.heroLabel}>Safe-to-Spend</span>
        <h2 className={styles.heroAmount}>${data.safeToSpend.toLocaleString()}</h2>
      </section>

      {/* Stats Board */}
      <section className={styles.statsGrid}>
        <div className={`${styles.card} ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <div className={`${styles.statDot} ${styles.income}`}></div>
            <span className={styles.statLabel}>Total Income</span>
          </div>
          <span className={styles.statValue}>${data.totalIncome.toLocaleString()}</span>
        </div>
        
        <div className={`${styles.card} ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <div className={`${styles.statDot} ${styles.expense}`}></div>
            <span className={styles.statLabel}>Total Expenses</span>
          </div>
          <span className={styles.statValue}>${data.totalExpenses.toLocaleString()}</span>
        </div>
        
        <div className={`${styles.card} ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <div className={`${styles.statDot} ${styles.savings}`}></div>
            <span className={styles.statLabel}>Savings</span>
          </div>
          <span className={styles.statValue}>${data.savings.toLocaleString()}</span>
        </div>
      </section>

      {/* Allocations and Charts layout */}
      <div className={styles.bottomGrid}>
        {/* Allocation Section */}
        <section className={styles.card}>
          <h3 className={styles.sectionTitle}>Monthly Allocation</h3>
          <div className={styles.allocationList}>
            <div className={styles.allocationItem}>
              <span className={styles.statLabel}>Tax</span>
              <span className={styles.statValue} style={{ fontSize: '1.25rem' }}>${data.allocation.tax}</span>
            </div>
            <div className={styles.allocationItem}>
              <span className={styles.statLabel}>Target Savings</span>
              <span className={styles.statValue} style={{ fontSize: '1.25rem' }}>${data.allocation.savings}</span>
            </div>
            <div className={styles.allocationItem}>
              <span className={styles.statLabel}>Spendable</span>
              <span className={styles.statValue} style={{ fontSize: '1.25rem' }}>${data.allocation.spendable}</span>
            </div>
          </div>
        </section>

        {/* Monthly Summary Section */}
        <section className={styles.card}>
          <h3 className={styles.sectionTitle}>Monthly Summary</h3>
          <div className={styles.placeholderChart}>
            Chart Placeholder
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
