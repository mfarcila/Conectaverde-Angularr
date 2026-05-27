import { Component } from '@angular/core';

interface ContactRequest {
  nombre: string;
  correo: string;
  tipo: string;
  mensaje: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  request: ContactRequest = {
    nombre: '',
    correo: '',
    tipo: 'Hogar',
    mensaje: ''
  };

  sent = false;

  submitForm(): void {
    this.sent = true;
  }
}
