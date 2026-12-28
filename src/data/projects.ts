import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    title: "AliceQL",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceQL.png",
    description: "Cliente gráfico para bases de datos de escritorio.",
    tech: [
      "React",
      "TypeScript",
      "Rust",
      "Tauri",
      "Tailwind CSS",
      "Zustand",
      "Monaco Editor",
      "PostgreSQL",
      "SQL Server",
    ],
    isModal: true,
    madeWithAI: true,
    fullDescription:
      "Estudio de bases de datos de escritorio construido con Rust, Tauri y React, con soporte para PostgreSQL y SQL Server, editor SQL con IntelliSense, diagramas entidad-relación y asistente de consultas con IA.",
    features: [
      "Conexión a PostgreSQL y SQL Server",
      "Gestión de conexiones guardadas",
      "Prueba de conexión con diagnósticos",
      "Explorador de esquemas, tablas, vistas y columnas",
      "Listado de procedimientos almacenados",
      "Editor SQL con IntelliSense",
      "Pestañas de consulta independientes",
      "Ejecución del script completo o de la selección",
      "Resultados con filtro, ordenamiento y métricas",
      "Exportación de resultados a CSV y JSON",
      "Diagrama entidad-relación interactivo",
      "Generación de consultas con IA",
      "Soporte para Claude, OpenAI y OmniRoute",
      "Vista de datos y estructura de tablas",
      "Barra lateral colapsable",
      "Tema oscuro",
      "Guía de solución de problemas integrada",
    ],
    projectUrl: "https://github.com/leonardoburgosd/aliceql",
    gallery: [
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql1.png",
        title: "Conexiones guardadas",
        description:
          "Lista de conexiones a PostgreSQL y SQL Server con opciones para conectar, editar y eliminar",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql2.png",
        title: "Nueva conexión",
        description:
          "Formulario para registrar una conexión con prueba de conexión y detección de la versión del motor",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql3.png",
        title: "Configuración de IA",
        description:
          "Configuración del proveedor, modelo y clave de API para el asistente de consultas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql4.png",
        title: "Editor SQL",
        description:
          "Pestaña de consulta con resaltado de sintaxis, autocompletado y explorador de esquemas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql5.png",
        title: "Ejecución de consultas",
        description:
          "Resultados de la consulta en una grilla con filas, tiempo de ejecución y métricas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql6.png",
        title: "Resultados lado a lado",
        description:
          "Dos consultas ejecutadas en paralelo con paneles de resultados que se pueden acomodar lado a lado",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql7.png",
        title: "Comparación de resultados",
        description:
          "Tablas de resultados de ambas consultas visibles al mismo tiempo para comparar datos",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql8.png",
        title: "Vista de datos de tabla",
        description:
          "Vista completa de una tabla con paginación, tipos de datos y edición de celdas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql9.png",
        title: "Estructura de tabla",
        description:
          "Vista de campos y columnas con tipos, valores por defecto, nulabilidad y llave primaria",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql10.png",
        title: "Diagrama ERD",
        description:
          "Diagrama entidad-relación interactivo con tablas, campos y relaciones",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql11.png",
        title: "Relaciones resaltadas",
        description:
          "Dos tablas relacionadas resaltadas en el diagrama para visualizar su relación",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql12.png",
        title: "Consulta con IA",
        description:
          "Generación de una consulta SQL a partir de una descripción en lenguaje natural",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/aliceql13.png",
        title: "Barra lateral colapsada",
        description:
          "Menú lateral de tablas oculto para ampliar el área de trabajo del editor",
      },
    ],
  },
  {
    title: "HttpMotion",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/HttpMotion.png",
    description:
      "Cliente HTTP de escritorio ligero para probar endpoints",
    tech: ["Electron", "React", "TypeScript", "Express", "Rush"],
    isModal: true,
    fullDescription:
      "Cliente HTTP de escritorio estilo Postman construido con Electron, React y Express. Usa un proxy local para evitar problemas de CORS y permite guardar colecciones, historial y variables, además de detectar endpoints automáticamente en proyectos locales.",
    features: [
      "Métodos GET, POST, PUT, PATCH, DELETE, HEAD y OPTIONS",
      "Params, headers y body JSON, texto o form",
      "Autenticación Bearer y Basic",
      "Variables reutilizables con {{nombre}}",
      "Colecciones de requests guardadas",
      "Historial de las últimas 50 solicitudes",
      "Proxy local sin problemas de CORS",
      "Detección de endpoints en proyectos C#, TypeScript, JavaScript, Python, Java, Go, PHP, Ruby, Rust y Elixir",
      "Generación automática de body JSON a partir de DTOs y esquemas",
      "Detección del stack del proyecto (Frontend, Backend o ambos)",
      "Respuesta con status, tiempo, tamaño, body y headers",
      "Configuración de IA con Claude, OpenAI y OmniRoute",
      "Reporte de fallos con vista previa y apertura de issue en GitHub",
      "Actualizaciones automáticas en la app instalada",
      "Instaladores para Windows y Linux",
    ],
    projectUrl: "https://github.com/leonardoburgosd/httpmotion",
  },
  {
    title: "Visual Code Sharp",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/VisualCodeSharp.png",
    description: "IDE ligero para C# y .NET escrito en Rust",
    tech: ["Rust", "egui", "C#", ".NET", "Roslyn", "tree-sitter"],
    isModal: true,
    fullDescription:
      "IDE ligero para C# y .NET escrito en Rust con egui y potenciado por Roslyn, con explorador de soluciones, IntelliSense, depuración DAP, Git, NuGet y chat con IA.",
    features: [
      "IDE ligero para C# y .NET inspirado en Visual Studio",
      "Escrito en Rust con egui y Roslyn como motor de lenguaje",
      "Ventana de inicio con soluciones recientes y creación de proyectos",
      "Explorador de soluciones (.sln, .slnx y .csproj)",
      "Editor con resaltado de sintaxis tree-sitter",
      "IntelliSense, diagnósticos y navegación de código con Roslyn",
      "Ir a definición, referencias, peek definition y jerarquía de llamadas",
      "Acciones rápidas, renombrado de símbolos, formato y limpieza de código",
      "Buscador y reemplazo en el documento o en toda la solución",
      "Compilar, ejecutar y publicar proyectos .NET",
      "Depuración con DAP (netcoredbg), puntos de interrupción, variables y Hot Reload",
      "Temas oscuro y claro, con modo naranja al ejecutar o depurar",
      "NuGet con auditoría de vulnerabilidades",
      "Git integrado",
      "Chat con IA configurable con vista previa de ediciones",
      "Emuladores Android y cargas de trabajo MAUI",
      "Actualizaciones e instaladores para Windows y Linux",
    ],
    projectUrl: "https://github.com/leonardoburgosd/VisualCodeSharp",
  },
  {
    title: "Avitrax",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax.webp",
    description: "Sistema de gestión de control de cuentas",
    tech: ["React", "Tailwind CSS", "NestJS"],
    isModal: true,
    madeWithAI: true,
    fullDescription:
      "Sistema de gestión de control de cuentas por cobrar y por pagar",
    features: [
      "Autenticación",
      "Modo claro/oscuro",
      "Dashboard de resumen",
      "Registro de ventas",
      "Registro de pagos",
      "Gestión de clientes",
      "Cruce de jabas",
      "Reportes",
      "Gestión de zonas",
      "Historial de precios",
      "Gestión de camiones",
      "Gestión de jabas",
      "Gestión de usuarios",
    ],
    projectUrl: "#", // Placeholder
    gallery: [
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax1.webp",
        title: "Login",
        description: "Autenticacion basica",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax2.webp",
        title: "Modo claro",
        description: "Modo claro de la aplicacion",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax3.webp",
        title: "Dashboard",
        description: "Dashboard de resumen de cuentas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax4.webp",

        title: "Registro de ventas",
        description: "Registro de ventas por cliente",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax5.webp",
        title: "Registro de pagos",
        description: "Registro de pagos por usuario, fecha y monto",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax6.webp",
        title: "Gestión de clientes",
        description: "Gestión de clientes",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax7.webp",
        title: "Cruce de jabas",
        description:
          "Comparación en conteo de jabas entre el sistema y el usuario",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax8.webp",
        title: "Reportes",
        description: "Reportes de estados de cuenta",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax9.webp",
        title: "Gestión de zonas",
        description: "Gestión de zonas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax10.webp",
        title: "Historial de precios",
        description: "Historial de precios por día",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax11.webp",
        title: "Gestión de camiones",
        description: "Gestión de camiones de transporte",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax12.webp",
        title: "Gestión de jabas",
        description: "Gestión de pesos de jabas",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/avitrax13.webp",
        title: "Gestión de usuarios",
        description: "Gestión de usuarios con permisos granulares",
      },
    ],
  },
  {
    title: "Dining Web",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/diningWeb.webp",
    description: "Sistema de gestión de reporte de comidas corporativo",
    tech: ["React", "Tailwind CSS", "Firebase"],
    isModal: true,
    madeWithAI: true,
    fullDescription:
      "Sistema de vista de pases de comida corporativa y gestión de usuarios",
    features: [
      "Autenticación",
      "Historial de pases de comida con filtro de fecha",
      "Descarga de reporte en hoja de calculo",
      "Gestión de usuarios con permisos y funcionalidades",
    ],
    projectUrl: "#", // Placeholder
    gallery: [
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/diningweb1.webp",
        title: "Login",
        description: "Autenticacion basica",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/diningweb2.webp",
        title: "Registro de pases registrados",
        description: "Lista de pases registrados sincronizados desde DiningAPP",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/diningweb3.webp",
        title: "Gestión de usuarios",
        description: "Gestión de usuarios con permisos granulares",
      },
    ],
  },
  {
    title: "Dining APP",
    description: "Aplicacion movil para registrar empleados y pases de comida",
    tech: ["FluterFlow", "Firebase"],
    isModal: true,
    madeWithAI: false,
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/diningApp.avif",
    fullDescription:
      "Aplicacion móvil para registro de pases de comida con Firebase y FlutterFlow",
    features: [
      "Registro de empleados",
      "Registro de pases de comida por documento de identidad",
      "Historial de pases de comida",
      "Funcionamiento offline",
      "Impresión térmica por bluetooth",
      "Desarga de reporte",
      "Sincronización de datos con Firebase",
    ],
    gallery: [
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp1.jpg",
        title: "Inicio",
        description: "Pantalla principal",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp2.jpg",
        title: "Registro del pase de comida",
        description: "Ingresa el número de documento del empleado",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp3.jpg",
        title: "Pantalla de pases generado",
        description: "Muestra el pase generado y permite su impresión",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp4.jpg",
        title: "Pantalla de la configuración",
        description:
          "Opciones de registro de empleado, registro de pase de comida y sincronización con la base de datos",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp5.jpg",
        title: "Lista de empleados",
        description:
          "Vista de empleados registrados y botón para agregar un nuevo empleado, editar, eliminar y ver QR",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp6.jpg",
        title: "Registro de empleado",
        description: "Formulario de registro de empleado",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp7.jpg",
        title: "Actualización de empleado",
        description: "Formulario de actualización de datos de empleado",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp8.jpg",
        title: "Historial de registro de pases",
        description:
          "Historial de registro de pases de comida y descarga de reporte",
      },
      {
        url: "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/dinningApp9.jpg",
        title: "Sincronización de datos",
        description:
          "Sincronización de datos y lista de cambios realizados en la base de datos",
      },
    ],
  },
  {
    title: "Auth0rize",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/authdashboard.avif",
    description: "Proyecto de administración de autenticación de usuarios",
    tech: ["Angular", "C#", "Postgre"],
    madeWithAI: true,
    projectUrl: "https://auth0rize.leonardoburgos.site",
  },
  {
    title: "ButtonStyle",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/buttonstyleportada.avif",
    description: "Proyecto con HTML y CSS de estilo de botones",
    tech: ["HTML", "CSS"],
    projectUrl: "https://github.com/leonardoburgosd/button-styles",
  },
  {
    title: "BCreate",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/bcCreate.avif",
    description: "Estructura y código SQL para crear un blog",
    tech: ["SqlServer"],
    projectUrl: "https://github.com/leonardoburgosd/bd-structure",
  },
  {
    title: "Integra:login",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/integragroup.avif",
    description: "Proyecto de diseño de registro y login en Photoshop",
    tech: ["Photoshop"],
    projectUrl: "https://github.com/leonardoburgosd/bd-structure",
  },
  {
    title: "Akamika",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/akamikaProyc.avif",
    description: "Platforma de educación online",
    tech: ["C#", "SqlServer", "Bootstrap"],
    projectUrl: "https://www.youtube.com/watch?v=63l2ByJUAUM",
  },
  {
    title: "Aplicativo movil con IOT",
    imageUrl:
      "https://s3.us-east-2.amazonaws.com/leonardoburgosd.site/portafolio/preview/firebaseProyc.avif",
    description:
      "Proyecto encendido de diodo led desde Xamarin con Firebase y Arduino sin ESP",
    tech: ["Firebase", "C#", "Xamain", "Arduino"],
    projectUrl: "https://www.youtube.com/watch?v=whdph6Q_oek",
  },
];
