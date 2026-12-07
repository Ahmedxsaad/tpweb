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
  // family = the font + a fallback if it isn't installed
  readonly fonts = [
    { name: 'Arial', family: 'Arial, sans-serif' },
    { name: 'Times New Roman', family: '"Times New Roman", serif' },
    { name: 'Courier New', family: '"Courier New", monospace' },
    { name: 'Georgia', family: 'Georgia, serif' },
    { name: 'Verdana', family: 'Verdana, sans-serif' },
    { name: 'Comic Sans MS', family: '"Comic Sans MS", cursive' },
  ];

  readonly color = signal('#198754');
  readonly size = signal(30);
  readonly font = signal(this.fonts[0].family);
}
