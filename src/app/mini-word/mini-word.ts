import { Component, signal } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, NgStyle],
  selector: 'app-mini-word',
  styleUrl: './mini-word.css',
  templateUrl: './mini-word.html',
})
export class MiniWord {
  // The fonts the user can choose from.
  // "name" is what the list shows.
  // "family" is what CSS uses: the font, then a backup family that always
  // exists (serif, sans-serif...), in case the font is not installed.
  readonly fonts = [
    { name: 'Arial', family: 'Arial, sans-serif' },
    { name: 'Times New Roman', family: '"Times New Roman", serif' },
    { name: 'Courier New', family: '"Courier New", monospace' },
    { name: 'Georgia', family: 'Georgia, serif' },
    { name: 'Verdana', family: 'Verdana, sans-serif' },
    { name: 'Comic Sans MS', family: '"Comic Sans MS", cursive' },
  ];

  // The 3 settings of the paragraph, with their starting values.
  readonly color = signal('#198754'); // green
  readonly size = signal(30); // in pixels
  readonly font = signal(this.fonts[0].family); // Arial
}
