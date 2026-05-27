import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  steps = [
    {
      title: 'Identifica tus residuos',
      description: 'El usuario revisa que materiales tiene disponibles para reciclar en casa o en su negocio.'
    },
    {
      title: 'Consulta una ruta cercana',
      description: 'La plataforma muestra puntos verdes y recolectores aliados disponibles segun la zona.'
    },
    {
      title: 'Programa la entrega',
      description: 'El usuario registra sus datos y solicita orientacion o una recoleccion programada.'
    }
  ];

  problems = [
    {
      number: '01',
      title: 'Desconocimiento',
      description: 'Muchos usuarios no saben que materiales se pueden reciclar ni como deben prepararlos.'
    },
    {
      number: '02',
      title: 'Poca visibilidad',
      description: 'Los puntos de recoleccion existen, pero no siempre son faciles de encontrar.'
    },
    {
      number: '03',
      title: 'Baja continuidad',
      description: 'Sin recordatorios ni rutas claras, el habito de reciclaje se pierde rapidamente.'
    }
  ];

  services = [
    {
      title: 'Mapa de puntos verdes',
      description: 'Consulta ubicaciones cercanas para entregar plastico, carton, vidrio y residuos especiales.'
    },
    {
      title: 'Guia de separacion',
      description: 'Presenta recomendaciones rapidas para clasificar residuos en casa o negocio.'
    },
    {
      title: 'Recoleccion programada',
      description: 'Permite solicitar una visita de un recolector aliado segun disponibilidad.'
    }
  ];

  impacts = [
    { label: 'ODS 11', description: 'Ciudades y comunidades sostenibles' },
    { label: 'ODS 12', description: 'Produccion y consumo responsables' },
    { label: 'Angular', description: 'Componentes, rutas, plantillas, TypeScript, Sass y Bootstrap' }
  ];

  materials = ['Plastico', 'Carton', 'Vidrio', 'Papel', 'Metal', 'Residuos especiales'];

  scrollToSolution(): void {
    document.getElementById('solucion')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
