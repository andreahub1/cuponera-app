export interface ICuponData {
  id: string;
  name: string;
  category: string;
  img?: string;
}

export class Cupon implements ICuponData {
  id: string;
  name: string;
  category: string;
  img?: string;

  constructor(data: ICuponData) {
    this.id = data.id || '';
    this.name = data.name || '';
    this.category = data.category || 'todos';
    this.img = data.img || 'assets/shapes.svg';
  }

  isValid(): boolean {
    return !!(this.id && this.name && this.category);
  }

  isEqual(other: Cupon): boolean {
    return this.id === other.id;
  }
}
