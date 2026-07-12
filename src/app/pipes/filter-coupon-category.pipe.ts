import { Pipe, PipeTransform } from '@angular/core';
import { Cupon } from '../models/cupon.model';

@Pipe({
  name: 'filterCouponCategory'
})
export class FilterCouponCategoryPipe implements PipeTransform {

  transform(coupons: Cupon[], category: string): Cupon[] {
    // Retorna un arreglo filtrado por categoria
    return coupons.filter(coupon => coupon.category === category);
  }

}