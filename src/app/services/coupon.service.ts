import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Cupon, ICuponData } from '../models/cupon.model';

@Injectable({
  providedIn: 'root'
})
export class CouponService {
  private STORAGE_KEY = 'coupons_list';

  private defaultCoupons: ICuponData[] = [
    {
      id: '1',
      name: 'Combo Hamburguesa 2x1',
      category: 'food',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'
    },
    {
      id: '2',
      name: '50% en Jeans y Camisetas',
      category: 'clothes',
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    }
  ];

  async getCoupons(): Promise<Cupon[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (value) {
      try {
        const parsed: ICuponData[] = JSON.parse(value);
        if (parsed && parsed.length > 0) {
          return parsed.map(c => new Cupon(c));
        }
      } catch (e) {
        console.error('Error al parsear cupones:', e);
      }
    }
    
    const initial = this.defaultCoupons.map(c => new Cupon(c));
    await this.saveCoupons(initial);
    return initial;
  }

  async saveCoupons(coupons: Cupon[]): Promise<void> {
    const rawData = coupons.map(c => ({
      id: c.id,
      name: c.name,
      category: c.category,
      img: c.img
    }));
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(rawData)
    });
  }
}
