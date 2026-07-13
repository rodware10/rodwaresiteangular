import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { LanguageSelectorComponent } from './shared/language-selector/language-selector.component';
import { TranslatePipe } from './shared/translate.pipe';
import { TranslateService } from './shared/translate.service';
import { HomeComponent } from './home/home.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { IngenieriaSoftwareComponent } from './ingenieria-software/ingenieria-software.component';
import { AplicacionesEscritorioComponent } from './aplicaciones-escritorio/aplicaciones-escritorio.component';
import { AplicacionesWebComponent } from './aplicaciones-web/aplicaciones-web.component';
import { AplicacionesMobilesComponent } from './aplicaciones-mobiles/aplicaciones-mobiles.component';
import { ConsultoriaSistemasInformacionComponent } from './consultoria-sistemas-informacion/consultoria-sistemas-informacion.component';
import { GoogleAppsOffice365Component } from './google-apps-office-365/google-apps-office-365.component';
import { BusinessIntelligenceComponent } from './business-intelligence/business-intelligence.component';
import { ArtificialIntelligenceComponent } from './artificial-intelligence/artificial-intelligence.component';
import { EstrategiaMediosSocialesComponent } from './estrategia-medios-sociales/estrategia-medios-sociales.component';
import { NosotrosComponent } from './nosotros/nosotros.component';
import { ContactoComponent } from './contacto/contacto.component';
import { ProductosComponent } from './productos/productos.component';
import { PoliticaPrivacidadComponent } from './politica-privacidad/politica-privacidad.component';

export function initializeTranslations(translate: TranslateService): () => Promise<void> {
  return () => firstValueFrom(translate.initialize());
}

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LanguageSelectorComponent,
    TranslatePipe,
    HomeComponent,
    ServiciosComponent,
    IngenieriaSoftwareComponent,
    AplicacionesEscritorioComponent,
    AplicacionesWebComponent,
    AplicacionesMobilesComponent,
    ConsultoriaSistemasInformacionComponent,
    GoogleAppsOffice365Component,
    BusinessIntelligenceComponent,
    ArtificialIntelligenceComponent,
    EstrategiaMediosSocialesComponent,
    NosotrosComponent,
    ContactoComponent,
    ProductosComponent,
    PoliticaPrivacidadComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [
    TranslateService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeTranslations,
      deps: [TranslateService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

