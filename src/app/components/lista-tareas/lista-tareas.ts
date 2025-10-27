import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Tarea } from '../../models/tarea.interface';
import { TareaService } from '../../services/tarea';

@Component({
  selector: 'app-lista-tareas',
  templateUrl: './lista-tareas.component.html'
})
export class ListaTareasComponent implements OnInit {

  // La '$' es una convención para identificar variables de tipo Observable
  tareasFiltradas$!: Observable<Tarea[]>;

  constructor(private tareaService: TareaService) { }

  ngOnInit(): void {
    // Obtenemos el flujo de datos (stream) del servicio
    this.tareasFiltradas$ = this.tareaService.getTareas().pipe(
      
      // 'map' (de RxJS) recibe el array completo emitido por el observable
      map(tareas => 
        tareas
          // 'filter' (de Array) filtra el array para mantener 
          // solo las tareas donde 'completada' es true
          .filter(tarea => tarea.completada)
          
          // 'map' (de Array) transforma cada elemento del array filtrado
          .map(tarea => ({
            ...tarea, // Copiamos el objeto original
            nombre: tarea.nombre.toUpperCase() // Transformamos el nombre
          }))
      )
    );
  }
}
