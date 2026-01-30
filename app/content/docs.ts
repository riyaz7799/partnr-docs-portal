export type Locale = "en" | "es" | "fr" | "de";
export type DocSlug = "introduction";

export const docsContent: Record<
  Locale,
  Record<DocSlug, { title: string; description: string; body: string }>
> = {
  en: {
    introduction: {
      title: "Introduction",
      description:
        "Welcome to the documentation. This guide helps you understand the platform.",
      body:
        "This documentation explains how to use the platform, its features, and APIs effectively.",
    },
  },
  es: {
    introduction: {
      title: "Introducción",
      description:
        "Bienvenido a la documentación. Esta guía le ayuda a comprender la plataforma.",
      body:
        "Esta documentación explica cómo usar la plataforma, sus funciones y APIs.",
    },
  },
  fr: {
    introduction: {
      title: "Introduction",
      description:
        "Bienvenue dans la documentation. Ce guide vous aide à comprendre la plateforme.",
      body:
        "Cette documentation explique comment utiliser la plateforme, ses fonctionnalités et ses API.",
    },
  },
  de: {
    introduction: {
      title: "Einführung",
      description:
        "Willkommen in der Dokumentation. Diese Anleitung hilft Ihnen, die Plattform zu verstehen.",
      body:
        "Diese Dokumentation erklärt, wie man die Plattform, ihre Funktionen und APIs nutzt.",
    },
  },
};
