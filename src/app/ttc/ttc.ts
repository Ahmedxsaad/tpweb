import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, CurrencyPipe],
  selector: 'app-ttc',
  styleUrl: './ttc.css',
  templateUrl: './ttc.html',
})
export class Ttc {
  readonly price = signal(0); 
  readonly quantity = signal(1); 
  readonly tva = signal(18); 


  readonly unitPriceTtc = computed(() => this.price() * (1 + this.tva() / 100));

  readonly discountPercent = computed(() => {
    const quantity = this.quantity();
    if (quantity > 15) {
      return 30;
    }
    if (quantity >= 10) {
      return 20;
    }
    return 0;
  });

  readonly totalBeforeDiscount = computed(() => this.unitPriceTtc() * this.quantity());

  readonly discount = computed(() => (this.totalBeforeDiscount() * this.discountPercent()) / 100);

  readonly totalTtc = computed(() => this.totalBeforeDiscount() - this.discount());
}
