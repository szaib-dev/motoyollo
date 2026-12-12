import React, { useEffect, useId, useRef, useState } from 'react';
import { FiCheck, FiChevronDown } from 'react-icons/fi';

export function Picker({ label, value, options, onChange, placeholder }) {
  const id = useId();
  const container = useRef(null);
  const trigger = useRef(null);
  const items = useRef([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const choices = placeholder ? [{ value: '', label: placeholder }, ...options] : options;
  const selected = choices.findIndex((item) => item.value === value);

  useEffect(() => {
    if (!open) return;
    items.current[active]?.focus();
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (!container.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function choose(item) {
    onChange(item.value);
    setOpen(false);
    trigger.current.focus();
  }

  function onKey(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      trigger.current.focus();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (!open) {
      setActive(Math.max(0, selected));
      setOpen(true);
      return;
    }
    const last = choices.length - 1;
    setActive((index) => {
      if (event.key === 'Home') return 0;
      if (event.key === 'End') return last;
      return event.key === 'ArrowDown' ? Math.min(last, index + 1) : Math.max(0, index - 1);
    });
  }

  return <div className="picker" ref={container} onKeyDown={onKey} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <span id={id + '-label'} className="picker-label">{label}</span>
    <button ref={trigger} type="button" className="picker-trigger" aria-expanded={open} aria-haspopup="listbox"
      aria-labelledby={id + '-label ' + id + '-value'} aria-controls={open ? id + '-options' : undefined}
      onClick={() => { setActive(Math.max(0, selected)); setOpen(!open); }}>
      <span id={id + '-value'}>{choices[selected]?.label ?? label}</span><FiChevronDown aria-hidden="true" />
    </button>
    {open && <div className="picker-options" role="listbox" id={id + '-options'} aria-labelledby={id + '-label'}>
      {choices.map((item, index) => <button type="button" role="option" key={item.value} aria-selected={item.value === value}
        ref={(element) => { items.current[index] = element; }} tabIndex={active === index ? 0 : -1}
        onClick={() => choose(item)}>{item.label}{item.value === value && <FiCheck aria-hidden="true" />}</button>)}
    </div>}
  </div>;
}

export const pickerOptions = (values) => values.map((value) => ({ value, label: value }));
