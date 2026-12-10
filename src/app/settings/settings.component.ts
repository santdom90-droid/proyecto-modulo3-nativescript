import { Component, OnInit } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

@Component({
  selector: 'ns-settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  private readonly KEY_USUARIO = 'nombre_usuario';
  nombreUsuario: string = '';
  mensajeGuardado: string = '';

  ngOnInit(): void {
    // Punto 6: Leer el nombre de usuario guardado en ApplicationSettings
    this.nombreUsuario = ApplicationSettings.getString(this.KEY_USUARIO, 'Invitado');
  }

  // Punto 5: Persistir el nombre de usuario en ApplicationSettings
  guardarUsuario(): void {
    ApplicationSettings.setString(this.KEY_USUARIO, this.nombreUsuario.trim());
    this.mensajeGuardado = `Usuario guardado: ${this.nombreUsuario}`;
  }
}
