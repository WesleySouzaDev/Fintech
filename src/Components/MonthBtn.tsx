import React from 'react';
import styles from '../CSS/MonthBtn.module.css';
import { useData } from '../Context/DataContext';

const formateDate = (date: Date) => {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
};

const nameMonth = (n: number) => {
  const date = new Date();
  date.setMonth(date.getMonth() + n);
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
  }).format(date);
};

const MonthBtn = ({ n }: { n: number }) => {
  const { setInicial, setFinal } = useData();

  const setMonth = (n: number) => {
    const date = new Date();
    date.setMonth(date.getMonth() + n);
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    setInicial(formateDate(firstDay));
    setFinal(formateDate(lastDay));
  };

  return (
    <button className={styles.btn} onClick={() => setMonth(n)}>
      {nameMonth(n)}
    </button>
  );
};

export default MonthBtn;
