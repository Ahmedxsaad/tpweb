import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule, CurrencyPipe],
  template: `
    <h2>TTC Calculator</h2>
    <div class="row">
      <label>Prix HT <input type="number" [(ngModel)]="price" /></label>
      <label>Quantité <input type="number" [(ngModel)]="quantity" /></label>
      <label>TVA <input type="number" [(ngModel)]="tva" /></label>
    </div>

    <div class="row">
      <div class="result">Prix unitaire TTC : {{ unitPriceTtc | currency }}</div>
      <div class="result">Prix total TTC : {{ totalTtc | currency }}</div>
      <div class="result">Discount : {{ discount | currency }}</div>
    </div>
  `,
  styles: `
    .row { display: flex; gap: 1rem; margin-bottom: 1rem; }
    label, .result { flex: 1; }
    label input { display: block; width: 100%; }
    .result { padding: 0.75rem; background: #e8eef7; border-radius: 4px; }
  `,
})
export class Ttc {
  // default values asked by the exercise
  price = 0;
  quantity = 1;
  tva = 18;

  get unitPriceTtc() {
    return this.price * (1 + this.tva / 100);
  }

  // 10 < quantity <= 15 -> 20%, quantity > 15 -> 30%, otherwise none
  get discountRate() {
    if (this.quantity > 15) return 0.3;
    if (this.quantity > 10) return 0.2;
    return 0;
  }

  get discount() {
    return this.unitPriceTtc * this.quantity * this.discountRate;
  }

  get totalTtc() {
    return this.unitPriceTtc * this.quantity - this.discount;
  }
}
