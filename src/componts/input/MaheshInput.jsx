import React from "react";
import styles from "./MaheshInput.module.css";

const MaheshInput = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  disabled = false,
  required = false,
  name,
  className = "",
}) => {
  return (
    <div className={styles.wrapper}>
      {label && (
        <label className={styles.label}>
          {label} {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <input
        type={type}
        className={`${styles.input} ${error ? styles.errorInput : ""} ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        name={name}
      />

      {error && <p className={styles.errorText}>{error}</p>}
    </div>
  );
};

export default MaheshInput;