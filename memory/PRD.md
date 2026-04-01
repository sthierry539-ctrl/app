# PRD - Advanse IA Landing Page

## Problem Statement
Landing page para a metodologia Advanse IA de criacao de imagens de estudio com IA, com ementa, previa interativa, contagem regressiva, FAQ, design responsivo.

## User Personas
- Fotografos buscando expandir portfolio com IA
- Profissionais de marketing e criadores de conteudo
- Designers interessados em fotografia com IA

## Core Requirements
- Hero section com headline, CTA e countdown (15/04/2026)
- Slider interativo antes/depois
- Ementa com 6 modulos
- Galeria/carrossel de imagens
- FAQ acordeao (6 perguntas)
- Formulario de inscricao (nome + email)
- Design escuro sofisticado (#000000 + #00FF00)
- Responsivo mobile

## Architecture
- Frontend: React + TailwindCSS + Shadcn UI
- Backend: FastAPI + MongoDB
- Fonts: Outfit (headings) + Manrope (body) + JetBrains Mono (mono)

## What's Been Implemented (Dec 2025)
- Hero section com background AI, countdown timer, CTA
- Navbar glassmorphism com menu mobile
- Before/After interactive slider
- Curriculum grid (6 modulos via API)
- Gallery carousel (Shadcn Carousel)
- FAQ accordion (Shadcn Accordion)
- Registration form com MongoDB persistence
- Backend APIs: GET /api/faq, GET /api/curriculum, POST /api/register, GET /api/registrations/count
- All tests passing 100%

## Prioritized Backlog
- P0: Done (core landing page complete)
- P1: Email notifications on registration, Social proof counter
- P2: Testimonials section, Video embed, Pricing tiers
