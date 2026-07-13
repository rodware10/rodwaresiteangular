import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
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

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, data: { seoKey: 'home' } },
  { path: 'servicios', component: ServiciosComponent, data: { seoKey: 'servicios' } },
  { path: 'ingenieria-software', component: IngenieriaSoftwareComponent, data: { seoKey: 'software' } },
  { path: 'aplicaciones-escritorio', component: AplicacionesEscritorioComponent, data: { seoKey: 'desktopApps' } },
  { path: 'aplicaciones-web', component: AplicacionesWebComponent, data: { seoKey: 'webApps' } },
  { path: 'aplicaciones-mobiles', component: AplicacionesMobilesComponent, data: { seoKey: 'mobileApps' } },
  { path: 'consultoria-sistemas-informacion', component: ConsultoriaSistemasInformacionComponent, data: { seoKey: 'consulting' } },
  { path: 'google-apps-office-365', component: GoogleAppsOffice365Component, data: { seoKey: 'workspace365' } },
  { path: 'business-intelligence', component: BusinessIntelligenceComponent, data: { seoKey: 'businessIntelligence' } },
  { path: 'artificial-intelligence', component: ArtificialIntelligenceComponent, data: { seoKey: 'artificialIntelligence' } },
  { path: 'estrategia-medios-sociales', component: EstrategiaMediosSocialesComponent, data: { seoKey: 'socialMedia' } },
  { path: 'nosotros', component: NosotrosComponent, data: { seoKey: 'about' } },
  { path: 'contacto', component: ContactoComponent, data: { seoKey: 'contact' } },
  { path: 'productos', component: ProductosComponent, data: { seoKey: 'products' } },
  { path: 'politica-privacidad', component: PoliticaPrivacidadComponent, data: { seoKey: 'privacy' } },
  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}

