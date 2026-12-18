import React, { createContext, useState } from 'react';

// Форма со встроенным состоянием.
// onSubmit(values) — если вернёт объект ошибок { поле: 'текст' }, они покажутся у Input.

export const FormContext = createContext(null);

export default function Form({
  initialValues = {},
  onSubmit,
  children,
  className = '',
  ...rest
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setValue = (name, value) =>
    setValues((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await onSubmit?.(values);
      if (result && typeof result === 'object') setErrors(result);
      else setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  const ctx = { values, setValue, errors, submitting };

  return (
    <FormContext.Provider value={ctx}>
      <form className={className} onSubmit={handleSubmit} noValidate {...rest}>
        {typeof children === 'function' ? children(ctx) : children}
      </form>
    </FormContext.Provider>
  );
}
