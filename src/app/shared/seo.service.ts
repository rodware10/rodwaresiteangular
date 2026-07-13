import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { filter, startWith } from 'rxjs/operators';
import { TranslateService } from './translate.service';

type SeoLanguage = 'es' | 'en';

interface SeoText {
  title: string;
  description: string;
  keywords: string;
}

type SeoPages = Record<string, Record<SeoLanguage, SeoText>>;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly siteName = 'Rodware Internacional S.A';
  private readonly siteUrl = 'https://www.rodware.net';
  private readonly defaultImage = `${this.siteUrl}/assets/images/logo.png`;

  private readonly pages: SeoPages = {
    home: {
      es: {
        title: 'Rodware | Ingenieria de software, IA y consultoria tecnologica',
        description: 'Rodware desarrolla software a la medida, aplicaciones web, BI, inteligencia artificial y consultoria en sistemas para empresas en Costa Rica y Latinoamerica.',
        keywords: 'ingenieria de software Costa Rica, desarrollo de software a la medida, inteligencia artificial para empresas, consultoria tecnologica, business intelligence, aplicaciones web'
      },
      en: {
        title: 'Rodware | Software Engineering, AI and Technology Consulting',
        description: 'Rodware builds custom software, web applications, business intelligence, AI solutions and information systems consulting for companies in Costa Rica and Latin America.',
        keywords: 'software engineering Costa Rica, custom software development, AI for business, technology consulting, business intelligence, web applications'
      }
    },
    servicios: {
      es: {
        title: 'Servicios de software, BI, IA y consultoria | Rodware',
        description: 'Servicios de ingenieria de software, consultoria en sistemas, business intelligence, inteligencia artificial e integracion tecnologica para organizaciones.',
        keywords: 'servicios de software, consultoria en sistemas, business intelligence Costa Rica, inteligencia artificial empresas, integracion tecnologica'
      },
      en: {
        title: 'Software, BI, AI and Consulting Services | Rodware',
        description: 'Software engineering, information systems consulting, business intelligence, artificial intelligence and technology integration services for organizations.',
        keywords: 'software services, information systems consulting, business intelligence Costa Rica, artificial intelligence services, technology integration'
      }
    },
    software: {
      es: {
        title: 'Ingenieria de software y desarrollo a la medida | Rodware',
        description: 'Desarrollo de software a la medida con analisis, arquitectura, seguridad, calidad, mantenimiento e integracion para procesos empresariales.',
        keywords: 'ingenieria de software, desarrollo a la medida, desarrollo de sistemas, arquitectura de software, calidad de software, seguridad informatica'
      },
      en: {
        title: 'Software Engineering and Custom Development | Rodware',
        description: 'Custom software development with analysis, architecture, security, quality, maintenance and integration for business processes.',
        keywords: 'software engineering, custom software development, systems development, software architecture, software quality, information security'
      }
    },
    desktopApps: {
      es: {
        title: 'Aplicaciones de escritorio a la medida | Rodware',
        description: 'Diseno y desarrollo de aplicaciones de escritorio confiables para estaciones de trabajo, operaciones internas e integracion con sistemas empresariales.',
        keywords: 'aplicaciones de escritorio, desarrollo desktop, software empresarial, aplicaciones Windows, sistemas internos'
      },
      en: {
        title: 'Custom Desktop Applications | Rodware',
        description: 'Design and development of reliable desktop applications for workstations, internal operations and business system integration.',
        keywords: 'desktop applications, desktop software development, business software, Windows applications, internal systems'
      }
    },
    webApps: {
      es: {
        title: 'Desarrollo de aplicaciones web empresariales | Rodware',
        description: 'Aplicaciones web seguras, rapidas y adaptadas a procesos de negocio, con enfoque en experiencia, mantenimiento e integracion.',
        keywords: 'desarrollo de aplicaciones web, aplicaciones web empresariales, desarrollo web Costa Rica, software web, sistemas web'
      },
      en: {
        title: 'Business Web Application Development | Rodware',
        description: 'Secure and fast web applications adapted to business processes, with focus on experience, maintenance and integration.',
        keywords: 'web application development, business web applications, web development Costa Rica, web software, web systems'
      }
    },
    mobileApps: {
      es: {
        title: 'Aplicaciones moviles para empresas | Rodware',
        description: 'Desarrollo de aplicaciones moviles para smartphones y tablets, conectadas con procesos, datos y sistemas de la organizacion.',
        keywords: 'aplicaciones moviles, desarrollo movil, apps para empresas, aplicaciones para tablets, software movil'
      },
      en: {
        title: 'Mobile Applications for Business | Rodware',
        description: 'Mobile application development for smartphones and tablets, connected with organizational processes, data and systems.',
        keywords: 'mobile applications, mobile app development, business apps, tablet applications, mobile software'
      }
    },
    consulting: {
      es: {
        title: 'Consultoria en sistemas de informacion | Rodware',
        description: 'Consultoria tecnologica para sistemas de informacion, sistemas web, redes, hardware, seguridad, calidad de software y estrategia digital.',
        keywords: 'consultoria en sistemas de informacion, consultoria tecnologica Costa Rica, sistemas web, redes y hardware, seguridad informatica'
      },
      en: {
        title: 'Information Systems Consulting | Rodware',
        description: 'Technology consulting for information systems, web systems, networks, hardware, security, software quality and digital strategy.',
        keywords: 'information systems consulting, technology consulting Costa Rica, web systems consulting, networks and hardware, information security'
      }
    },
    workspace365: {
      es: {
        title: 'Integracion Google Workspace y Microsoft 365 | Rodware',
        description: 'Acompanamiento para integrar Google Workspace y Microsoft 365 en empresas, correo, colaboracion, seguridad y productividad en la nube.',
        keywords: 'Google Workspace Costa Rica, Microsoft 365 empresas, integracion Office 365, correo empresarial, colaboracion en la nube'
      },
      en: {
        title: 'Google Workspace and Microsoft 365 Integration | Rodware',
        description: 'Guidance to integrate Google Workspace and Microsoft 365 for business email, collaboration, security and cloud productivity.',
        keywords: 'Google Workspace Costa Rica, Microsoft 365 business, Office 365 integration, business email, cloud collaboration'
      }
    },
    businessIntelligence: {
      es: {
        title: 'Business Intelligence y analisis de datos | Rodware',
        description: 'Soluciones de business intelligence, reportes, indicadores, clasificacion y analisis de datos para mejorar decisiones empresariales.',
        keywords: 'business intelligence Costa Rica, analisis de datos, BI empresarial, indicadores de negocio, reportes gerenciales'
      },
      en: {
        title: 'Business Intelligence and Data Analysis | Rodware',
        description: 'Business intelligence solutions, reports, indicators, classification and data analysis to improve business decisions.',
        keywords: 'business intelligence Costa Rica, data analysis, business BI, business indicators, management reports'
      }
    },
    artificialIntelligence: {
      es: {
        title: 'Inteligencia artificial para empresas | Rodware',
        description: 'Integracion de inteligencia artificial, automatizacion, agentes de IA, analisis de datos y productividad para equipos empresariales.',
        keywords: 'inteligencia artificial para empresas, agentes de IA, automatizacion con IA, consultoria IA, integracion inteligencia artificial'
      },
      en: {
        title: 'Artificial Intelligence for Business | Rodware',
        description: 'Artificial intelligence integration, automation, AI agents, data analysis and productivity solutions for business teams.',
        keywords: 'AI for business, AI agents, AI automation, artificial intelligence consulting, AI integration'
      }
    },
    socialMedia: {
      es: {
        title: 'Estrategia de medios sociales y marketing digital | Rodware',
        description: 'Estrategia de medios sociales, mercadeo digital y presencia online para conectar mejor con clientes y oportunidades de negocio.',
        keywords: 'estrategia de medios sociales, marketing digital Costa Rica, redes sociales empresas, presencia online, mercadeo en redes'
      },
      en: {
        title: 'Social Media Strategy and Digital Marketing | Rodware',
        description: 'Social media strategy, digital marketing and online presence services to connect with customers and business opportunities.',
        keywords: 'social media strategy, digital marketing Costa Rica, business social media, online presence, social media marketing'
      }
    },
    about: {
      es: {
        title: 'Nosotros | Rodware Internacional S.A',
        description: 'Conozca Rodware Internacional S.A, empresa con mas de 20 anos de experiencia en software, tecnologia, consultoria y soluciones digitales.',
        keywords: 'Rodware Internacional, empresa de software Costa Rica, consultoria tecnologica, experiencia en software, soluciones digitales'
      },
      en: {
        title: 'About Rodware Internacional S.A',
        description: 'Learn about Rodware Internacional S.A, a company with more than 20 years of experience in software, technology, consulting and digital solutions.',
        keywords: 'Rodware Internacional, software company Costa Rica, technology consulting, software experience, digital solutions'
      }
    },
    contact: {
      es: {
        title: 'Contacto | Rodware software y consultoria',
        description: 'Contacte a Rodware para conversar sobre desarrollo de software, inteligencia artificial, business intelligence, integracion y consultoria tecnologica.',
        keywords: 'contacto Rodware, desarrollo software Costa Rica, consultoria tecnologica, soluciones IA, business intelligence'
      },
      en: {
        title: 'Contact Rodware | Software and Consulting',
        description: 'Contact Rodware to discuss software development, artificial intelligence, business intelligence, integration and technology consulting.',
        keywords: 'contact Rodware, software development Costa Rica, technology consulting, AI solutions, business intelligence'
      }
    },
    products: {
      es: {
        title: 'Productos de software | Rodware',
        description: 'Productos y soluciones de software de Rodware para apoyar procesos empresariales, informacion, productividad e integracion tecnologica.',
        keywords: 'productos de software, soluciones de software, software empresarial, productividad empresarial, integracion tecnologica'
      },
      en: {
        title: 'Software Products | Rodware',
        description: 'Rodware software products and solutions to support business processes, information, productivity and technology integration.',
        keywords: 'software products, software solutions, business software, business productivity, technology integration'
      }
    },
    privacy: {
      es: {
        title: 'Politica de privacidad | Rodware',
        description: 'Politica de privacidad de Rodware Internacional S.A para el uso de informacion de contacto y comunicaciones del sitio web.',
        keywords: 'politica de privacidad Rodware, privacidad datos, informacion de contacto, privacidad sitio web'
      },
      en: {
        title: 'Privacy Policy | Rodware',
        description: 'Rodware Internacional S.A privacy policy for website contact information and communications.',
        keywords: 'Rodware privacy policy, data privacy, contact information, website privacy'
      }
    }
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private title: Title,
    private meta: Meta,
    private translate: TranslateService
  ) {}

  init(): void {
    combineLatest([
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd),
        startWith(null)
      ),
      this.translate.lang$
    ]).subscribe(() => this.applySeo());
  }

  private applySeo(): void {
    const seoKey = this.getSeoKey();
    const lang = this.translate.currentLang;
    const page = this.pages[seoKey]?.[lang] || this.pages['home'][lang];
    const url = `${this.siteUrl}${this.router.url.split('?')[0].split('#')[0]}`;

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'keywords', content: page.keywords });
    this.meta.updateTag({ name: 'author', content: this.siteName });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ property: 'og:type', content: 'website' }, "property='og:type'");
    this.meta.updateTag({ property: 'og:site_name', content: this.siteName }, "property='og:site_name'");
    this.meta.updateTag({ property: 'og:title', content: page.title }, "property='og:title'");
    this.meta.updateTag({ property: 'og:description', content: page.description }, "property='og:description'");
    this.meta.updateTag({ property: 'og:url', content: url }, "property='og:url'");
    this.meta.updateTag({ property: 'og:image', content: this.defaultImage }, "property='og:image'");
    this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_CR' : 'en_US' }, "property='og:locale'");
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: this.defaultImage });
    this.setCanonical(url);
    this.setStructuredData(page, url);
  }

  private getSeoKey(): string {
    let child = this.route;
    while (child.firstChild) {
      child = child.firstChild;
    }

    return child.snapshot.data['seoKey'] || 'home';
  }

  private setCanonical(url: string): void {
    let link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");

    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private setStructuredData(page: SeoText, url: string): void {
    let script = document.getElementById('rodware-json-ld') as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = 'rodware-json-ld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: this.siteName,
      url,
      logo: this.defaultImage,
      image: this.defaultImage,
      email: 'info@rodware.net',
      telephone: '+506 88290739',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Escazu',
        addressRegion: 'San Jose',
        addressCountry: 'CR'
      },
      areaServed: ['Costa Rica', 'Latin America', 'United States'],
      description: page.description,
      knowsAbout: page.keywords.split(',').map(keyword => keyword.trim())
    });
  }
}
