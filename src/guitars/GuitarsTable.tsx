import React from 'react';
import '../GuitarsTable.css';
import { initialGuitars } from './guitarData';
import { useGuitarCollection } from './useGuitarCollection';
import { useKeyboardNav } from './useKeyboardNav';
import { GuitarTableHeader } from './GuitarTableHeader';
import { GuitarViewRow } from './GuitarViewRow';
import { GuitarEditRow } from './GuitarEditRow';
import { UserBanner } from './UserBanner';

function GuitarsTable() {
  const { guitars, editingId, editValues, startEdit, cancelEdit, saveEdit, deleteGuitar, handleChange } =
    useGuitarCollection(initialGuitars);

  const { focusedIndex, setFocusedIndex, tableBodyRef, handleTableKeyDown, notifyDelete } =
    useKeyboardNav(guitars.length, editingId !== null);

  const handleDelete = (id: number) => {
    const removedIndex = guitars.findIndex(g => g.id === id);
    deleteGuitar(id);
    notifyDelete(removedIndex, guitars.length - 1);
  };

  return (
    <div className="guitars-wrapper">
      <UserBanner />
      <h2>Guitar Collection</h2>
      <table className="guitars-table">
        <GuitarTableHeader />
        <tbody ref={tableBodyRef} tabIndex={0} onKeyDown={handleTableKeyDown}>
          {guitars.map((guitar, index) => {
            const isEditing = editingId === guitar.id;

            return isEditing && editValues ? (
              <GuitarEditRow
                key={guitar.id}
                editValues={editValues}
                onSave={saveEdit}
                onCancel={cancelEdit}
                onChange={handleChange}
              />
            ) : (
              <GuitarViewRow
                key={guitar.id}
                guitar={guitar}
                index={index}
                isFocused={focusedIndex === index}
                onFocus={setFocusedIndex}
                onEdit={startEdit}
                onDelete={handleDelete}
              />
            );
          })}
        </tbody>
      </table>
      <div className="guitars-hint">Use ↑ ↓ arrow keys to navigate rows. Click the table to focus it.</div>
    </div>
  );
}

export default GuitarsTable;
