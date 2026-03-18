import { useState } from 'react';
import { Guitar, GuitarId } from './types';

export interface GuitarCollectionState {
  guitars: Guitar[];
  editingId: GuitarId | null;
  editValues: Guitar | null;
  startEdit(guitar: Guitar): void;
  cancelEdit(): void;
  saveEdit(): void;
  deleteGuitar(id: GuitarId): void;
  handleChange(field: keyof Guitar, value: string): void;
}

export function useGuitarCollection(initial: Guitar[]): GuitarCollectionState {
  const [guitars, setGuitars] = useState<Guitar[]>(initial);
  const [editingId, setEditingId] = useState<GuitarId | null>(null);
  const [editValues, setEditValues] = useState<Guitar | null>(null);

  const startEdit = (guitar: Guitar) => {
    setEditingId(guitar.id);
    setEditValues({ ...guitar });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues(null);
  };

  const saveEdit = () => {
    if (!editValues) return;
    setGuitars(prev => prev.map(g => g.id === editValues.id ? editValues : g));
    setEditingId(null);
    setEditValues(null);
  };

  const deleteGuitar = (id: GuitarId) => {
    setGuitars(prev => prev.filter(g => g.id !== id));
  };

  const handleChange = (field: keyof Guitar, value: string) => {
    if (!editValues) return;
    setEditValues({
      ...editValues,
      [field]: field === 'year' || field === 'price' ? Number(value) : value,
    });
  };

  return { guitars, editingId, editValues, startEdit, cancelEdit, saveEdit, deleteGuitar, handleChange };
}
