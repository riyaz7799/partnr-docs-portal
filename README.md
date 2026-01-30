# Partnr Docs Portal

A high-performance, multi-language documentation portal built with **Next.js App Router**, designed to demonstrate modern documentation architecture using **Incremental Static Regeneration (ISR)**, **internationalization (i18n)**, and a **production-ready UI**.

This project simulates a real-world SaaS documentation platform with versioned docs, language switching, search, API reference rendering, and a dark-theme user experience.

---

## 🚀 Project Objectives

The goal of this project is to:

- Build a **real-world documentation portal** similar to product docs used by modern SaaS companies.
- Demonstrate **ISR (Incremental Static Regeneration)** for fast, scalable documentation.
- Implement **i18n with sub-path routing** for global users.
- Provide a **professional UI** with sidebar navigation, search, versioning, and theming.
- Run the entire application in a **containerized Docker environment**.

---

## 🛠 Tech Stack

- **Next.js 16 (App Router)**
- **React + TypeScript**
- **Tailwind CSS**
- **Docker & Docker Compose**
- **Swagger UI React**
- **ISR (Incremental Static Regeneration)**

---


---

## 🌍 Internationalization (i18n)

The application supports **4 languages** using sub-path routing:

- English → `/en/docs/...`
- Spanish → `/es/docs/...`
- French → `/fr/docs/...`
- German → `/de/docs/...`

The **language switcher** updates the URL and renders localized content dynamically.

---

## 📄 Documentation Pages & ISR

- Route pattern:  
/[locale]/docs/v[1-3]/[slug]

- All documentation pages are:
- **Statically generated**
- **Revalidated every 60 seconds** using ISR

This ensures:
- Fast initial loads
- Automatic background updates without full rebuilds

---

## 🔍 Search

- Client-side search bar for documentation content
- Includes:
- Search input
- Results container
- No-results state
- Designed to be easily replaceable with Algolia DocSearch

---

## 📚 Sidebar Navigation

- Collapsible sidebar for documentation navigation
- Displays links based on:
- Current language
- Selected documentation version
- Each link includes test-friendly `data-testid` attributes

---

## 🔄 Version Selector

- Supports documentation versions:
- v1
- v2
- v3
- Changing versions updates the URL while preserving the current page slug

---

## 🎨 Theme Support

- Dark / Light theme toggle
- Defaults to system preference
- Implemented using a clean, accessible UI

---

## 📑 Table of Contents (TOC)

- Auto-generated TOC for each documentation page
- Links to headings within the page
- Enhances navigation for long technical docs

---

## 💬 Feedback Widget

- Simple feedback form available on documentation pages
- Allows users to submit comments
- Displays a success message on submission (mock backend)

---

## 📎 API Reference

- Route: `/api-reference`
- Renders API documentation using **Swagger UI**
- Loads specification from:
 /public/openapi.json

 
---

## 🐳 Docker Setup

### Services

- **app**: Next.js application

### Run with Docker

docker-compose up --build -d
 
 App runs on: http://localhost:3000
 

Healthcheck verifies app availability automatically


⚙ Environment Variables


A .env.example file is included to document required environment variables.

NEXT_PUBLIC_SITE_NAME=Partnr Docs

NODE_ENV=development


No real secrets are included.

▶ Running Locally (Without Docker)
npm install
npm run dev


Open:

http://localhost:3000/en/docs/v1/introduction

✅ Key Learnings

Implementing ISR with App Router

Handling async route params safely

Designing scalable documentation architecture

Building production-ready UI with testing hooks

Containerizing Next.js applications



📌 Conclusion

This project demonstrates a realistic documentation portal with modern Next.js best practices.
It balances performance, scalability, and developer experience, closely reflecting how professional product documentation systems are built and deployed.
