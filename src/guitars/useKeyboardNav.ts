import React, { useState, useEffect, useRef, Dispatch, SetStateAction, RefObject } from 'react';

export interface KeyboardNavState {
  focusedIndex: number;
  setFocusedIndex: Dispatch<SetStateAction<number>>;
  tableBodyRef: RefObject<HTMLTableSectionElement | null>;
  handleTableKeyDown(e: React.KeyboardEvent): void;
  notifyDelete(removedIndex: number, newLength: number): void;
}

export function useKeyboardNav(itemCount: number, isEditing: boolean): KeyboardNavState {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const tableBodyRef = useRef<HTMLTableSectionElement>(null);

  useEffect(() => {
    if (!isEditing) tableBodyRef.current?.focus();
  }, [isEditing, focusedIndex]);

  const handleTableKeyDown = (e: React.KeyboardEvent) => {
    if (isEditing) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex(i => Math.min(i + 1, itemCount - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex(i => Math.max(i - 1, 0));
    }
  };

  const notifyDelete = (removedIndex: number, newLength: number) => {
    setFocusedIndex(Math.min(removedIndex, newLength - 1));
  };

  return { focusedIndex, setFocusedIndex, tableBodyRef, handleTableKeyDown, notifyDelete };
}
