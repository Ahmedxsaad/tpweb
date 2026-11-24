import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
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
      <div class="result">Prix unitaire TTC : {{ unitPriceTtc() | currency }}</div>
      <div class="result">Prix total TTC : {{ totalTtc() | currency }}</div>
      <div class="result">Discount : {{ discount() | currency }}</div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .row {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    label,
    .result {
      flex: 1;
    }
    label input {
      display: block;
      width: 100%;
    }
    .result {
      padding: 0.75rem;
      background: #e8eef7;
      border-radius: 4px;
    }
  `,
})
export class Ttc {
  // default values asked by the exercise.
  // ngModel accepts a signal directly: typing calls .set() on it.
  price = signal(0);
  quantity = signal(1);
  tva = signal(18);

  // computed values are memoized: they are recalculated only when a signal they read changes
  unitPriceTtc = computed(() => this.price() * (1 + this.tva() / 100));

  // 10 < quantity <= 15 -> 20%, quantity > 15 -> 30%, otherwise none
  discountRate = computed(() => {
    const q = this.quantity();
    if (q > 15) return 0.3;
    if (q > 10) return 0.2;
    return 0;
  });

  discount = computed(() => this.unitPriceTtc() * this.quantity() * this.discountRate());

  totalTtc = computed(() => this.unitPriceTtc() * this.quantity() - this.discount());
}
