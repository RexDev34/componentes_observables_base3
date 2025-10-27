// src/app/services/tarea.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Tarea } from '../models/tarea.interface';

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  // Simulamos una base de datos con datos de prueba
  private tareasMock: Tarea[] = [
    { id: 1, nombre: 'Hacer la cama', completada: true },
    { id: 2, nombre: 'Comprar leche', completada: false },
    { id: 3, nombre: 'Estudiar Angular', completada: false },
    { id: 4, nombre: 'Pasear al perro', completada: true },
    { id: 5, nombre: 'Llamar a mamá', completada: false },
    { id: 6, nombre: 'Terminar el reporte', completada: true }
  ];

  constructor() { }

  /**
   * Método que devuelve un Observable con la lista de tareas.
   * Usamos 'of()' de RxJS para simular que es una llamada HTTP
   * que devuelve un Observable.
   */
  getTareas(): Observable<Tarea[]> {
    return of(this.tareasMock);
  }
}