/**
 * CustomDropdown component.
 * Keyboard-accessible dropdown with outside-click close.
 * Used for page size selection and other simple selectors.
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import styled from "styled-components";

const DropDown = styled.ul`
  position: absolute;
  bottom: 40px;
  z-index: 50;
`;

interface DropdownOption {
  label: string;
  value: string | number;
}

interface CustomDropdownProps {
  options: DropdownOption[];
  value: string | number;
  onChange: (value: string | number) => void;
  label?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = React.memo(
  ({ options, value, onChange, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const selectedOption = options.find((o) => o.value === value);

    // Close on outside click
    useEffect(() => {
      if (!isOpen) return;
      const handler = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }, [isOpen]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsOpen((prev) => !prev);
        } else if (e.key === "Escape") {
          setIsOpen(false);
        }
      },
      []
    );

    const handleOptionKeyDown = useCallback(
      (e: React.KeyboardEvent, optionValue: string | number) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onChange(optionValue);
          setIsOpen(false);
        }
      },
      [onChange]
    );

    return (
      <div ref={containerRef} className="relative inline-block">
        {label && (
          <span className="text-xs text-muted-foreground mr-1.5">{label}</span>
        )}
        <button
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-sm
            bg-card border border-border rounded-md
            hover:border-primary focus:outline-none focus:ring-2 focus:ring-ring
            transition-colors duration-150"
        >
          <span>{selectedOption?.label ?? value}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-150 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <DropDown
            role="listbox"
            className="absolute z-50 mb-1 w-full min-w-[80px] bg-card border border-border
              rounded-md shadow-lg py-1 max-h-48 overflow-auto"
          >
            {options.map((option) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                tabIndex={0}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                onKeyDown={(e) => handleOptionKeyDown(e, option.value)}
                className={`px-2.5 py-1.5 text-sm cursor-pointer
                  hover:bg-accent focus:bg-accent focus:outline-none
                  ${option.value === value ? "bg-accent font-medium" : ""}`}
              >
                {option.label}
              </li>
            ))}
          </DropDown>
        )}
      </div>
    );
  }
);

CustomDropdown.displayName = "CustomDropdown";

export default CustomDropdown;
