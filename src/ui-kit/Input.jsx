import React, { useContext } from 'react';
import { FormContext } from './Form.jsx';

export default function Input({
  name,
  label,
  hint,
  error,
  type = 'text',
  className = '',
  ...rest
}) {
  const form = useContext(FormContext);

  // Внутри <Form> значение и onChange подхватываются автоматически по name.
  const value = form ? form.values[name] ?? '' : rest.value;

  const own = {};
  if (form) {
    own.value = value;
    own.onChange = (e) =>
      form.setValue(name, e.target.type === 'checkbox' ? e.target.checked : e.target.value);
  }

  return (
    <label className={['uk-field', className].filter(Boolean).join(' ')}>
      {label && <span className="uk-field__label">{label}</span>}
      <input
        type={type}
        name={name}
        className={['uk-input', (error || form?.errors?.[name]) && 'uk-input--error']
          .filter(Boolean)
          .join(' ')}
        {...rest}
        {...own}
      />
      {(error || hint) && (
        <span className={error ? 'uk-field__error' : 'uk-field__hint'}>{error || hint}</span>
      )}
    </label>
  );
}
