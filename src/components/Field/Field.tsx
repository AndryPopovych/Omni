import type { FC, InputHTMLAttributes, SelectHTMLAttributes } from 'react';

import './Field.css';

function withClass(base: string, extra?: string): string {
  return extra ? `${base} ${extra}` : base;
}

/** Текстове поле в стилі Neo-Brutalism; приймає всі атрибути <input>. */
export const TextField: FC<InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  type = 'text',
  ...rest
}) => <input type={type} className={withClass('neo-input', className)} {...rest} />;

/** Випадний список у стилі Neo-Brutalism; приймає всі атрибути <select>. */
export const SelectField: FC<SelectHTMLAttributes<HTMLSelectElement>> = ({
  className,
  ...rest
}) => <select className={withClass('neo-select', className)} {...rest} />;
