import { Component, inject } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonText,
  Platform 
} from '@ionic/angular/standalone';
import { QRCodeComponent } from 'angularx-qrcode';
import { Cupon } from '../../models/cupon.model';
import { CouponService } from '../../services/coupon.service';
import { ScreenBrightness, GetBrightnessReturnValue } from '@capacitor-community/screen-brightness';
import { App } from '@capacitor/app';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonGrid, 
    IonRow, 
    IonCol, 
    IonText, 
    QRCodeComponent
  ]
})
export class Tab2Page {

  private couponService: CouponService = inject(CouponService);
  private platform: Platform = inject(Platform);

  QRCode!: string;
  private currentBrightness!: GetBrightnessReturnValue;

  async ionViewWillEnter() {
    if (!this.platform.is('desktop')) {
      this.currentBrightness = await ScreenBrightness.getBrightness();
      this.setMaxBrightness();

      // En iOS, si la app pasa a segundo plano, ajustamos el brillo según su estado
      if (this.platform.is('ios')) {
        App.addListener('appStateChange', (state) => {
          if (state.isActive) {
            this.setMaxBrightness();
          } else {
            this.restoreBrightness();
          }
        });
      }
    }

    // Cargar cupones activos
    const coupons: Cupon[] = await this.couponService.getCoupons();
    const couponsActive: Cupon[] = coupons.filter((coupon: Cupon) => coupon.active);
    
    this.QRCode = couponsActive.length > 0 ? JSON.stringify(couponsActive) : '';
  }

  ionViewDidLeave() {
    if (!this.platform.is('desktop')) {
      this.restoreBrightness();
      // Eliminar los listeners para evitar fuga de memoria o ejecuciones duplicadas
      App.removeAllListeners();
    }
  }

  setMaxBrightness() {
    ScreenBrightness.setBrightness({ brightness: 1 });
  }

  restoreBrightness() {
    ScreenBrightness.setBrightness({ brightness: this.currentBrightness.brightness });
  }

}