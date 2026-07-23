import { Pipe, PipeTransform } from '@angular/core';
import { Cupon } from '../models/cupon.model';

@Pipe({
  name: 'filterByCategory',
  standalone: true
})
export class FilterByCategoryPipe implements PipeTransform {
  transform(coupons: Cupon[], category: string): Cupon[] {
    if (!coupons || !category || category === 'todos') {
      return coupons;
    }
    return coupons.filter(c => c.category.toLowerCase() === category.toLowerCase());
  }
}
