import React from 'react';
import { Guitar } from './types';

export interface GuitarEditRowProps {
  editValues: Guitar;
  onSave(): void;
  onCancel(): void;
  onChange(field: keyof Guitar, value: string): void;
}

export function GuitarEditRow({ editValues, onSave, onCancel, onChange }: GuitarEditRowProps): React.ReactElement {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSave();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <tr className="row-even" style={{ cursor: 'default' }}>
      <td>{editValues.id}</td>
      <td><input autoFocus className="edit-input" value={editValues.brand} onChange={e => onChange('brand', e.target.value)} onKeyDown={handleKeyDown} /></td>
      <td><input className="edit-input" value={editValues.model} onChange={e => onChange('model', e.target.value)} onKeyDown={handleKeyDown} /></td>
      <td><input className="edit-input" value={editValues.type} onChange={e => onChange('type', e.target.value)} onKeyDown={handleKeyDown} /></td>
      <td><input className="edit-input" type="number" value={editValues.year} onChange={e => onChange('year', e.target.value)} onKeyDown={handleKeyDown} /></td>
      <td><input className="edit-input" type="number" value={editValues.price} onChange={e => onChange('price', e.target.value)} onKeyDown={handleKeyDown} /></td>
      <td>
        <button className="btn btn-save" onClick={onSave}>Save</button>
        <button className="btn btn-cancel" onClick={onCancel}>Cancel</button>
      </td>
    </tr>
  );
}
