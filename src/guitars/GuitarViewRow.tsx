import React from 'react';
import { TableRow, TableCell, Button } from '@ui5/webcomponents-react';
import '@ui5/webcomponents-icons/dist/edit.js';
import '@ui5/webcomponents-icons/dist/decline.js';
import { Guitar, GuitarId } from './types';
import { formatPrice } from './guitarUtils';

export interface GuitarViewRowProps {
  guitar: Guitar;
  index: number;
  isFocused: boolean;
  onFocus(index: number): void;
  onEdit(guitar: Guitar): void;
  onDelete(id: GuitarId): void;
}

export function GuitarViewRow({ guitar, index, isFocused, onFocus, onEdit, onDelete }: GuitarViewRowProps): React.ReactElement {
  return (
    <TableRow onClick={() => onFocus(index)}>
      <TableCell>{guitar.id}</TableCell>
      <TableCell>{guitar.brand}</TableCell>
      <TableCell>{guitar.model}</TableCell>
      <TableCell>{guitar.type}</TableCell>
      <TableCell>{guitar.year}</TableCell>
      <TableCell>{formatPrice(guitar.price)}</TableCell>
      <TableCell>
        <Button design="Transparent" icon="sap-icon://edit" tooltip="Edit" onClick={() => onEdit(guitar)} />
        <Button design="Negative" icon="sap-icon://decline" tooltip="Delete" onClick={() => onDelete(guitar.id)} />
      </TableCell>
    </TableRow>
  );
}
