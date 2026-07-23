import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonSegment, 
  IonSegmentButton, 
  IonLabel, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent 
} from '@ionic/angular/standalone';
import { CouponService } from '../../services/coupon.service';
import { Cupon } from '../../models/cupon.model';
import { FilterByCategoryPipe } from '../../pipes/filter-by-category.pipe';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonSegment, 
    IonSegmentButton, 
    IonLabel, 
    IonGrid, 
    IonRow, 
    IonCol, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent,
    FilterByCategoryPipe
  ]
})
export class Tab1Page implements OnInit {
  coupons: Cupon[] = [];
  selectedCategory: string = 'todos';

  private couponService = inject(CouponService);

  ngOnInit() {
    this.loadCoupons();
  }

  ionViewWillEnter() {
    this.loadCoupons();
  }

  async loadCoupons() {
    this.coupons = await this.couponService.getCoupons();
  }

  onCategoryChange(event: any) {
    this.selectedCategory = event.detail.value;
  }
}
