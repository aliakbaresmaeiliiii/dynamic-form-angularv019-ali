// main.ts
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import 'zone.js';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DynamicFormComponent],
  template: `<app-dynamic-form></app-dynamic-form>`,
})
export class App {}

bootstrapApplication(App, {
  providers: [provideHttpClient()],
});
