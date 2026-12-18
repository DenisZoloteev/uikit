import React from 'react';

export default function Button({
  children,
  variant = 'primary',   // primary | secondary | ghost | danger
  size = 'md',           // sm | md | lg
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = [
    'uk-btn',
    `uk-btn--${variant}`,
    `uk-btn--${size}`,
    loading && 'uk-btn--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={cls} disabled={disabled || loading} {...rest}>
      {loading && <span className="uk-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
