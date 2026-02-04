import React from 'react';
import DateInput from './DateInput';
import { useData } from '../Context/DataContext';

const DateRange = () => {
  const { inicial, final, setInicial, setFinal } = useData();

  return (
    <form className="box flex">
      <DateInput
        id="inicial"
        label="Data Inicial"
        value={inicial}
        onChange={({ target }) => setInicial(target.value)}
      />
      <DateInput
        id="final"
        label="Data Final"
        value={final}
        onChange={({ target }) => setFinal(target.value)}
      />
    </form>
  );
};

export default DateRange;
