# Proyecto: Tareas con Observables en Angular

Este proyecto es un ejemplo de cómo consumir un `Observable` desde un servicio de Angular, aplicar operadores de RxJS para transformar los datos y mostrarlos en la plantilla usando el pipe `async`.

## 1. El Servicio (`TareaService`)

El servicio simula una fuente de datos (como una API) y devuelve un `Observable` que emite un array de tareas.

`src/app/services/tarea.service.ts`
```typescript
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

  // Usamos 'of()' para devolver los datos mock como un Observable
  getTareas(): Observable<Tarea[]> {
    return of(this.tareasMock);
  }
}
