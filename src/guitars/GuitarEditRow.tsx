import React, { useEffect, useRef } from 'react';
import { TableRow, TableCell, Input, Button } from '@ui5/webcomponents-react';
import type { InputDomRef } from '@ui5/webcomponents-react';
import '@ui5/webcomponents-icons/dist/save.js';
import '@ui5/webcomponents-icons/dist/cancel.js';
import { Guitar } from './types';

export interface GuitarEditRowProps {
  editValues: Guitar;
  onSave(): void;
  onCancel(): void;
  onChange(field: keyof Guitar, value: string): void;
}

export function GuitarEditRow({ editValues, onSave, onCancel, onChange }: Readonly<GuitarEditRowProps>): React.ReactElement {
  const brandRef = useRef<InputDomRef>(null);

  useEffect(() => {
    const id = setTimeout(() => brandRef.current?.focus(), 0);
    return () => clearTimeout(id);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSave();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <TableRow>
      <TableCell>{editValues.id}</TableCell>
      <TableCell>
        <Input ref={brandRef} value={String(editValues.brand)} onInput={e => onChange('brand', (e.target as InputDomRef).value ?? '')} onKeyDown={handleKeyDown} />
      </TableCell>
      <TableCell>
        <Input value={String(editValues.model)} onInput={e => onChange('model', (e.target as InputDomRef).value ?? '')} onKeyDown={handleKeyDown} />
      </TableCell>
      <TableCell>
        <Input value={String(editValues.type)} onInput={e => onChange('type', (e.target as InputDomRef).value ?? '')} onKeyDown={handleKeyDown} />
      </TableCell>
      <TableCell>
        <Input type="Number" value={String(editValues.year)} onInput={e => onChange('year', (e.target as InputDomRef).value ?? '')} onKeyDown={handleKeyDown} />
      </TableCell>
      <TableCell>
        <Input type="Number" value={String(editValues.price)} onInput={e => onChange('price', (e.target as InputDomRef).value ?? '')} onKeyDown={handleKeyDown} />
      </TableCell>
      <TableCell>
        <Button design="Emphasized" icon="sap-icon://save" tooltip="Save" onClick={onSave} />
        <Button icon="sap-icon://cancel" tooltip="Cancel" onClick={onCancel} />
      </TableCell>
    </TableRow>
  );
}
