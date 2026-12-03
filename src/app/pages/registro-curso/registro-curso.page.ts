
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registro-curso',
  templateUrl: './registro-curso.page.html',
  styleUrls: ['./registro-curso.page.scss'],
  standalone: false
})
export class RegistroCursoPage {

  curso = {
    nombre: '',
    instructor: '',
    duracion: null as number | null,
    cupos: null as number | null
  };

  // Validar que la duración sea mayor a 5 horas
  duracionValida(): boolean {
    return this.curso.duracion !== null &&
           Number(this.curso.duracion) > 5;
  }

  // Validar que los cupos sean enteros positivos
  cuposValidos(): boolean {
    return this.curso.cupos !== null &&
           Number.isInteger(Number(this.curso.cupos)) &&
           Number(this.curso.cupos) > 0;
  }

  // Guardar información del curso
  guardarCurso(formulario: NgForm) {

    if (formulario.invalid ||
        !this.duracionValida() ||
        !this.cuposValidos()) {
      return;
    }

    console.log('Curso registrado correctamente:');
    console.log(this.curso);
  }

}
