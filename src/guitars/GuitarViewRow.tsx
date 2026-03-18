import React from 'react';
import { Guitar, GuitarId } from './types';
import { priceClass, formatPrice } from './guitarUtils';

export interface GuitarViewRowProps {
  guitar: Guitar;
  index: number;
  isFocused: boolean;
  onFocus(index: number): void;
  onEdit(guitar: Guitar): void;
  onDelete(id: GuitarId): void;
}

export function GuitarViewRow({ guitar, index, isFocused, onFocus, onEdit, onDelete }: GuitarViewRowProps): React.ReactElement {
  const rowClass = isFocused ? 'row-focused' : index % 2 === 0 ? 'row-even' : 'row-odd';

  return (
    <tr className={rowClass} onClick={() => onFocus(index)} style={{ cursor: 'default' }}>
      <td>{guitar.id}</td>
      <td>{guitar.brand}</td>
      <td>{guitar.model}</td>
      <td className={guitar.type === 'Electric' ? 'cell-electric' : 'cell-acoustic'}>{guitar.type}</td>
      <td className="cell-year">{guitar.year}</td>
      <td className={priceClass(guitar.price)}>{formatPrice(guitar.price)}</td>
      <td>
        <button className="btn btn-edit" onClick={() => onEdit(guitar)}>Edit</button>
        <button className="btn btn-delete" onClick={() => onDelete(guitar.id)}>Delete</button>
      </td>
    </tr>
  );
}
