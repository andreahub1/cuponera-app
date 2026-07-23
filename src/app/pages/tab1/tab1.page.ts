import { Component, inject } from '@angular/core';
import { JsonPipe, NgTemplateOutlet } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonSegmentView,
  IonSegmentContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonImg
} from '@ionic/angular/standalone';

import { CouponService } from '../../services/coupon.service';
import { Cupon } from '../../models/cupon.model';
import { FilterCouponCategoryPipe } from '../../pipes/filter-coupon-category.pipe';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonSegmentContent,
    IonSegmentView,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonImg,
    FilterCouponCategoryPipe,
    NgTemplateOutlet
  ],
})
export class Tab1Page {

  private couponService: CouponService = inject(CouponService);

  coupons: Cupon[] = [];

  async ionViewWillEnter() {
    this.coupons = await this.couponService.getCoupons();
    console.log(this.coupons);
  }

changeActive(coupon: Cupon) {
  coupon.active = !coupon.active;
  this.couponService.saveCoupons(this.coupons);
}
}