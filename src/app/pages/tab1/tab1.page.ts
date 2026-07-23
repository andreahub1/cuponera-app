import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, JsonPipe, NgFor, NgTemplateOutlet } from '@angular/common';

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
  IonImg,
  IonItem,
  IonIcon
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { cameraOutline } from 'ionicons/icons';

import { 
  CapacitorBarcodeScanner, 
  CapacitorBarcodeScannerTypeHint, 
  CapacitorBarcodeScannerScanResult 
} from '@capacitor/barcode-scanner';

import { CouponService } from '../../services/coupon.service';
import { ToastService } from '../../services/toast.service';
import { Cupon, ICuponData } from '../../models/cupon.model';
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
    IonImg,
    IonItem,
    IonIcon,
    NgFor,
    AsyncPipe,
    JsonPipe,
    NgTemplateOutlet,
    FilterCouponCategoryPipe
  ]
})
export class Tab1Page implements OnInit {
  private couponService = inject(CouponService);
  private toastService = inject(ToastService);

  coupons: Cupon[] = [];

  constructor() {
    addIcons({ cameraOutline });
  }

  async ngOnInit() {
    try {
      this.coupons = await this.couponService.getCoupons();
    } catch (err: any) {
      console.error('Error al cargar cupones:', err);
    }
  }

  startCamera() {
    CapacitorBarcodeScanner.scanBarcode({
      hint: CapacitorBarcodeScannerTypeHint.QR_CODE
    })
    .then((resultBarcode: CapacitorBarcodeScannerScanResult) => {
      console.log(resultBarcode);
      
      if (resultBarcode && resultBarcode.ScanResult) {
        try {
          const couponData: ICuponData = JSON.parse(resultBarcode.ScanResult);
          const coupon = new Cupon(couponData);

          if (coupon.isValid()) {
            const couponExist = this.coupons.some((c: Cupon) => c.isEqual(coupon));

            if (!couponExist) {
              this.coupons = [...this.coupons, coupon];
              
              // Guardar los cupones en el servicio/almacenamiento
              this.couponService.saveCoupons(this.coupons);
              
              this.toastService.showToast("Cupon agregado");
            } else {
              this.toastService.showToast("El cupon ya existe");
            }
          } else {
            this.toastService.showToast("El cupon es Invalido");
          }
        } catch (error: any) {
          console.error(error);
          this.toastService.showToast("QR error");
        }
      }
    })
    .catch((err: any) => {
      console.error('Error en el escáner:', err);
    });
  }
}