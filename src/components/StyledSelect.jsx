import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

export default function StyledSelect({
  id,
  name,
  value,
  defaultValue,
  onChange,
  options,
  placeholder,
  className = "",
  ariaLabel,
  required = false,
  disabled = false
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(value ?? defaultValue ?? "");
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (value !== undefined) setCurrent(value);
  }, [value]);

  useEffect(() => {
    if (!open) return undefined;

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const menuHeight = Math.min((options.length + 1) * 44 + 12, 260);
      const below = window.innerHeight - rect.bottom;
      const top = below >= menuHeight || rect.top < menuHeight
        ? rect.bottom + 8
        : Math.max(8, rect.top - menuHeight - 8);
      setPosition({ top, left: Math.max(8, rect.left), width: rect.width });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, options.length]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (!triggerRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const normalizedOptions = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  );
  const selected = normalizedOptions.find((option) => String(option.value) === String(current));
  const displayValue = selected?.label ?? placeholder ?? "";

  const choose = (option) => {
    if (value === undefined) setCurrent(option.value);
    onChange?.(option.value);
    setOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div className={`styled-select ${className}`}>
      <input type="hidden" name={name} value={current} required={required} />
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`styled-select-trigger ${open ? "open" : ""} ${!selected ? "placeholder" : ""}`}
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={handleKeyDown}
      >
        <span>{displayValue}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && createPortal(
        <div
          ref={menuRef}
          id={listId}
          className="styled-select-menu"
          role="listbox"
          style={{ top: position.top, left: position.left, width: position.width }}
        >
          {placeholder && (
            <button type="button" role="option" aria-selected={!selected} className={!selected ? "selected" : ""} onClick={() => choose({ value: "", label: placeholder })}>
              <span>{placeholder}</span>
            </button>
          )}
          {normalizedOptions.map((option) => {
            const isSelected = String(option.value) === String(current);
            return (
              <button
                key={String(option.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={isSelected ? "selected" : ""}
                onClick={() => choose(option)}
              >
                <span>{option.label}</span>
                {isSelected && <Check size={15} aria-hidden="true" />}
              </button>
            );
          })}
        </div>,
        document.body
      )}
    </div>
  );
}
