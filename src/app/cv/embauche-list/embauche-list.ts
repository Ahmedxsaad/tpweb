import { Component, inject } from '@angular/core';
import { DEFAULT_CV_IMAGE } from '../cv.model';
import { EmbaucheService } from '../embauche-service';

// The list of hired CVs. It only appears once someone is hired.
@Component({
  imports: [],
  selector: 'app-embauche-list',
  styleUrl: './embauche-list.css',
  templateUrl: './embauche-list.html',
})
export class EmbaucheList {
  private readonly embaucheService = inject(EmbaucheService);

  readonly embauchees = this.embaucheService.getEmbauchees();
  readonly budget = this.embaucheService.budget;
  readonly defaultImage = DEFAULT_CV_IMAGE;
}
