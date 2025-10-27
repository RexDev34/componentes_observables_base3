// src/app/models/tarea.interface.ts

/*
 * Usamos 'export' para que este archivo pueda ser
 * importado desde otros archivos (como tu componente o servicio).
 */
export interface Tarea {
  // Aquí definimos las propiedades y sus tipos
  
  id: number;
  nombre: string;
  completada: boolean;
  
  // También puedes añadir propiedades opcionales
  // usando '?' al final del nombre:
  // descripcion?: string; 
}