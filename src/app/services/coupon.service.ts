import { Injectable } from '@angular/core';
import { Cupon, ICuponData } from '../models/cupon.model';

@Injectable({
  providedIn: 'root',
})
export class CouponService {

  getCoupons() {
    return fetch('./assets/data/coupons.json')
      .then(async (res: Response) => {
        const couponData: ICuponData[] = await res.json();
        const coupons: Cupon[] = this.processCoupon(couponData);
        coupons.forEach(coupon => coupon.active = false);
        return coupons;
      })
      .catch(err => {
        return [];
      });
  }

  processCoupon(couponsData: ICuponData[]) {
    const coupons: Cupon[] = [];

    for (const couponData of couponsData) {
      const coupon = new Cupon(couponData);
      coupons.push(coupon);
    }

    return coupons;
  }

}