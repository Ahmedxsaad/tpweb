import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { photoOf } from '../models/cv';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-cv-list',
  imports: [NgOptimizedImage, RouterLink],
  template: `
    @for (cv of cvService.cvs(); track cv.id; let odd = $odd) {
      <!-- $odd is true for every second element -> alternating colors -->
      <div class="item" [class.odd]="odd">
        <button type="button" class="select" (click)="cvService.select(cv)">
          <img [ngSrc]="photo(cv)" width="40" height="40" alt="" />
          {{ cv.firstname }} {{ cv.name }}
        </button>
        <a [routerLink]="['/cv', cv.id]">Détails</a>
      </div>
    } @empty {
      <p role="status">{{ cvService.loading() ? 'Chargement des CVs…' : 'Aucun CV pour le moment.' }}</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0.5rem;
      background: #e6e9ee;
      border-bottom: 1px solid #c5ccd6;
    }
    .item.odd {
      background: #cfe0fc;
    }
    .select {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 44px;
      padding: 0.25rem;
      border: 0;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 0 0.5rem;
      color: #0a58ca;
    }
    img {
      border-radius: 50%;
    }
  `,
})
export class CvList {
  cvService = inject(CvService);
  protected readonly photo = photoOf;
}
