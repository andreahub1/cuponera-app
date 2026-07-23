import { Component, inject } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton, 
  IonIcon 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cameraOutline, qrCodeOutline } from 'ionicons/icons';
import { 
  CapacitorBarcodeScanner, 
  CapacitorBarcodeScannerTypeHint 
} from '@capacitor/barcode-scanner';
import { CouponService } from '../../services/coupon.service';
import { ToastService } from '../../services/toast.service';
import { Cupon, ICuponData } from '../../models/cupon.model';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton, 
    IonIcon
  ]
})
export class Tab2Page {
  private couponService = inject(CouponService);
  private toastService = inject(ToastService);

  constructor() {
    addIcons({ cameraOutline, qrCodeOutline });
  }

  async scanQR() {
    try {
      const result = await CapacitorBarcodeScanner.scanBarcode({
        hint: CapacitorBarcodeScannerTypeHint.QR_CODE
      });

      if (result && result.ScanResult) {
        const couponData: ICuponData = JSON.parse(result.ScanResult);
        const newCoupon = new Cupon(couponData);

        if (newCoupon.isValid()) {
          const currentCoupons = await this.couponService.getCoupons();
          const exists = currentCoupons.some(c => c.isEqual(newCoupon));

          if (!exists) {
            currentCoupons.push(newCoupon);
            await this.couponService.saveCoupons(currentCoupons);
            this.toastService.showToast('¡Cupón agregado con éxito!');
          } else {
            this.toastService.showToast('El cupón ya existe en tu lista');
          }
        } else {
          this.toastService.showToast('El código QR no es un cupón válido');
        }
      }
    } catch (error) {
      console.error('Error al escanear:', error);
      this.toastService.showToast('Error al abrir la cámara');
    }
  }
}
