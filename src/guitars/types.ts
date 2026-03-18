export type GuitarId = number;

export interface Guitar {
  id: GuitarId;
  brand: string;
  model: string;
  type: string;
  year: number;
  price: number;
}
