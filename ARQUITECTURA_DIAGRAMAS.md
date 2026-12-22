# Arquitectura y diagramas de Luft

Documentación de respaldo del sitio Luft Acoustic Solutions. Describe las rutas públicas, el recorrido del visitante y cómo se conectan la interfaz, el CMS y los servicios.

## 1. Mapa del sitio

```mermaid
flowchart TD
  home["Inicio /"]

  subgraph nav["Menu principal"]
    soluciones["Soluciones Acusticas /soluciones"]
    productos["Productos /productos"]
    configurador["Configurador /configurador"]
    proyectos["Proyectos /proyectos"]
    sustentabilidad["Sustentabilidad y Manufactura /sustentabilidad"]
    nosotros["Nosotros /nosotros"]
  end

  subgraph catalogo["Catalogo"]
    baffles["Coleccion Baffles /productos/baffles"]
    moducloud["Coleccion Moducloud /productos/moducloud"]
    macrocell["Coleccion Macrocell /productos/macrocell"]
    modugrid["Coleccion Modugrid /productos/modugrid"]
    walls["Walls: Wall Panel, Wall Acustile, Wall 3D"]
    fichaProducto["Ficha de producto /producto/slug"]
    fichaPdf["Ficha tecnica /ficha/slug"]
    tableScreens["Table Screens /producto/table-screens"]
  end

  subgraph casos["Proyectos"]
    fichaProyecto["Ficha de proyecto /proyectos/slug"]
  end

  contacto["Formulario de contacto /nosotros#contacto"]

  subgraph pie["Pie de pagina"]
    privacidad["Privacidad /privacidad"]
    terminos["Terminos /terminos"]
    cookies["Cookies /cookies"]
  end

  subgraph panel["Panel interno"]
    login["Entrar /admin/login"]
    admin["CMS /admin"]
  end

  home --> soluciones
  home --> productos
  home --> sustentabilidad
  home --> nav

  productos --> baffles
  productos --> moducloud
  productos --> macrocell
  productos --> modugrid
  productos --> walls
  baffles --> fichaProducto
  moducloud --> fichaProducto
  macrocell --> fichaProducto
  modugrid --> fichaProducto
  walls --> fichaProducto
  configurador --> fichaProducto
  fichaProducto --> fichaPdf
  fichaProducto --> tableScreens

  proyectos --> fichaProyecto
  soluciones --> fichaProyecto
  soluciones --> contacto
  fichaProducto --> contacto
  nosotros --> contacto

  home --> pie
  login --> admin
```

Este mapa muestra las páginas públicas, las colecciones del catálogo y los enlaces del menú, el pie y el panel. Las secciones del menú se pueden apagar desde el CMS; si una está apagada, su ruta responde 404.

## 2. Flujo de usuario

```mermaid
flowchart TD
  llega["Visitante llega a Inicio"]
  explora{"Que quiere hacer?"}
  servicios["Revisa Soluciones Acusticas"]
  catalogo["Entra a Productos"]
  coleccion["Elige una coleccion o un producto de muro"]
  detalle["Abre la ficha del producto"]
  color["Elige color, formato o densidad"]
  pdf["Descarga la ficha tecnica en PDF"]
  configura["Pasa por el Configurador"]
  proyectos["Revisa Proyectos"]
  cotiza["Pulsa Solicitar cotizacion"]
  agenda["Pulsa Contactanos o Agenda una cita"]
  formulario["Completa el formulario en Nosotros"]
  envia["Envia nombre, correo, ciudad, pais y tipo de proyecto"]
  gracias["Ve la confirmacion: un especialista Luft lo contactara"]
  panel["El equipo atiende el mensaje en el CMS"]

  llega --> explora
  explora --> servicios
  explora --> catalogo
  explora --> configura
  explora --> proyectos
  explora --> agenda

  catalogo --> coleccion
  coleccion --> detalle
  configura --> detalle
  detalle --> color
  color --> pdf
  color --> cotiza
  servicios --> agenda
  proyectos --> detalle

  cotiza --> formulario
  agenda --> formulario
  formulario --> envia
  envia --> gracias
  gracias --> panel
```

El objetivo del sitio es que el visitante conozca un producto o un servicio y pida cotización. El botón de la ficha lleva a `/nosotros` con el artículo y el color ya elegidos, y el mensaje queda guardado para el equipo.

## 3. Arquitectura técnica

```mermaid
flowchart LR
  subgraph cliente["Navegador"]
    visitante["Visitante"]
    editor["Equipo Luft"]
  end

  subgraph next["Next.js 16 App Router"]
    layout["app/layout.tsx"]
    chrome["SiteChrome, Header y Footer"]
    paginas["Paginas publicas en app/"]
    detalleUi["ProductDetail, Configurator, ContactForm"]
    tresD["Vistas 3D con Three.js"]
    fichaUi["Ficha y FichaDownload"]
    acciones["contacto-action y content-actions"]
    adminUi["Panel /admin"]
    proxyAdmin["proxy.ts en rutas /admin"]
  end

  subgraph datos["Contenido"]
    lectura["lib/public-content.ts"]
    catalogo["lib/catalog.ts como respaldo"]
    store["cms/store.ts"]
    local["Modo local: data/cms.json y public/uploads"]
    remoto["Supabase: tablas CMS, Auth y storage cms-media"]
  end

  subgraph assets["Estilos y archivos"]
    css["app/globals.css y Tailwind 4"]
    fuentes["Space Grotesk y Fraunces"]
    media["public/media"]
    modelos["modelos/rhino y /modelos/rhino/file"]
  end

  visitante --> layout
  editor --> proxyAdmin
  proxyAdmin --> adminUi
  layout --> chrome
  chrome --> paginas
  paginas --> detalleUi
  detalleUi --> tresD
  detalleUi --> fichaUi
  detalleUi --> acciones
  adminUi --> acciones
  paginas --> lectura
  lectura --> catalogo
  lectura --> store
  acciones --> store
  store --> local
  store --> remoto
  tresD --> modelos
  fichaUi --> media
  layout --> css
  layout --> fuentes
  chrome --> media
```

El frontend es Next.js con React. Las páginas leen el CMS; si no hay contenido publicado, usan el catálogo de `lib/catalog.ts`. El formulario y el panel escriben por acciones de servidor, en archivo local o en Supabase según las variables de entorno. Los modelos 3D, las fichas PDF y los medios viven en el propio proyecto.
