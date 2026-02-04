import React from 'react';

import styles from '../CSS/DateInput.module.css';

type IDateInpu = React.ComponentProps<'input'> & {
  label?: string;
};

const DateInput = ({ label, id, ...props }: IDateInpu) => {
  return (
    <div>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}
      <input
        className={styles.input}
        type="date"
        id={id}
        name={id}
        {...props}
      />
    </div>
  );
};

export default DateInput;
