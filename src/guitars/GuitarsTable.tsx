import React from 'react';
import { Table, Title } from '@ui5/webcomponents-react';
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

  const { focusedIndex, setFocusedIndex, notifyDelete } =
    useKeyboardNav(guitars.length, editingId !== null);

  const handleDelete = (id: number) => {
    const removedIndex = guitars.findIndex(g => g.id === id);
    deleteGuitar(id);
    notifyDelete(removedIndex, guitars.length - 1);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <UserBanner />
      <Title level="H2" style={{ marginBottom: '1rem' }}>Guitar Collection</Title>
      <Table>
        <GuitarTableHeader />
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
      </Table>
    </div>
  );
}

export default GuitarsTable;
