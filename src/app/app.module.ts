import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { NativeScriptModule, NativeScriptFormsModule } from '@nativescript/angular';
import { StoreModule } from '@ngrx/store';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './home/home.component';
import { BusquedaComponent } from './articulos/busqueda.component';
import { FavoritosComponent } from './articulos/favoritos.component';
import { SettingsComponent } from './settings/settings.component';
import { lecturaReducer } from './store/lectura.reducer';

@NgModule({
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    HttpClientModule,
    AppRoutingModule,
    // Registro del Store global de Redux (NgRx)
    StoreModule.forRoot({ lectura: lecturaReducer }),
  ],
  declarations: [
    HomeComponent,
    BusquedaComponent,
    FavoritosComponent,
    SettingsComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
