import { Injectable } from '@angular/core';
import { Cupon, ICuponData } from '../models/cupon.model';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class CouponService {

  private readonly DDR_KEY: string = "ddr_key_coupons";

  // 1. Nueva función para recuperar los cupones desde Preferences
  async recoverCoupons() {
    const couponsPreferences = await Preferences.get({ key: this.DDR_KEY });
    if (couponsPreferences.value) {
      return JSON.parse(couponsPreferences.value) as ICuponData[];
    }
    return null;
  }

  // 2. Función getCoupons actualizada
  async getCoupons() {
    const couponsData: ICuponData[] | null = await this.recoverCoupons();

    if (couponsData) {
      return this.processCoupons(couponsData);
    }

    return fetch('./assets/data/coupons.json')
      .then(async (res: Response) => {
        const couponData: ICuponData[] = await res.json();
        const coupons: Cupon[] = this.processCoupons(couponData);
        coupons.forEach(coupon => coupon.active = false);
        return coupons;
      })
      .catch(err => {
        return [];
      });
  }

  // 3. Nombre cambiado a processCoupons (en plural)
  processCoupons(couponsData: ICuponData[]) {
    const coupons: Cupon[] = [];

    for (const couponData of couponsData) {
      const coupon = new Cupon(couponData);
      coupons.push(coupon);
    }

    return coupons;
  }

  // 4. Función para guardar los cupones
  saveCoupons(coupons: Cupon[]) {
    const couponsData: ICuponData[] = coupons.map((coupon: Cupon) => coupon.toCouponData());

    Preferences.set({
      key: this.DDR_KEY,
      value: JSON.stringify(couponsData)
    });
  }

}