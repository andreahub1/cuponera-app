import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Cupon, ICuponData } from '../models/cupon.model';

@Injectable({
  providedIn: 'root'
})
export class CouponService {
  private STORAGE_KEY = 'cupones_guardados';

  private initialCoupons: ICuponData[] = [
    {
      id: '1',
      name: 'Combo Hamburguesa 2x1',
      category: 'food',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop'
    },
    {
      id: '2',
      name: '50% en Tenis Deportivos',
      category: 'clothes',
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop'
    },
    {
      id: '3',
      name: 'Pizza Familiar -30%',
      category: 'food',
      img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop'
    },
    {
      id: '4',
      name: 'Chamarra de Mezclilla',
      category: 'clothes',
      img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop'
    },
    {
      id: '5',
      name: 'Café & Dona Gratis',
      category: 'food',
      img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop'
    },
    {
      id: '6',
      name: 'Gorra Urbana 2x1',
      category: 'clothes',
      img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&auto=format&fit=crop'
    }
  ];

  async getCoupons(): Promise<Cupon[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    let couponsData: ICuponData[] = [];

    if (value) {
      try {
        couponsData = JSON.parse(value);
        // Si hay menos cupones guardados que los iniciales, actualizamos con la lista completa
        if (couponsData.length < this.initialCoupons.length) {
          couponsData = this.initialCoupons;
          await this.saveCouponsData(couponsData);
        }
      } catch (e) {
        couponsData = this.initialCoupons;
      }
    } else {
      couponsData = this.initialCoupons;
      await this.saveCouponsData(couponsData);
    }

    return couponsData.map(c => new Cupon(c));
  }

  async saveCoupons(coupons: Cupon[]): Promise<void> {
    const data: ICuponData[] = coupons.map(c => ({
      id: c.id,
      name: c.name,
      category: c.category,
      img: c.img
    }));
    await this.saveCouponsData(data);
  }

  private async saveCouponsData(data: ICuponData[]): Promise<void> {
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(data)
    });
  }

  async clearStorage(): Promise<void> {
    await Preferences.remove({ key: this.STORAGE_KEY });
  }
}
