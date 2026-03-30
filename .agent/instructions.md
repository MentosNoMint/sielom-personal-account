# Project Context: Sielom Personal Account

## Overview

This is a personal account portal for students and teachers.
**Key Architecture Feature**: A dynamic system of widgets that will later be manageable (configurable, add/remove) from a separate admin panel.

## Tech Stack

- **Framework**: Next.js 16, React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State & Data Fetching**: @tanstack/react-query, Axios
- **Animations**: GSAP (`gsap`, `@gsap/react`)
- **Structure**: Feature-Sliced Design (FSD)

## FSD Layers & Widgets

- `src/widgets`: Independent interface blocks combining features and entities.
  - `grade`: Widgets related to grades and academic performance.
  - `schedule`: Widgets related to timetables and schedules.
  - `tv`: Interactive TV screen ecosystem (e.g., broadcasting messages to screens, remote control features from the personal account).
- `src/features`: User interactions and specific business logic.
- `src/entities`: Business entities and data models.
- `src/shared`: Reusable infrastructure (UI kit, API clients).

## AI Agent Instructions

1. **Context Retention**: Always refer to this document to understand the project structure and primary stack.
2. **Widget Development**: When creating or modifying widgets, remember they are designed to be dynamic. They must be independent, loosely coupled, and configurable, keeping in mind they will be managed via an external admin panel.
3. **Architecture Rules**: Strictly follow Feature-Sliced Design (FSD) principles. Do not bypass layers (e.g., features should not import other features directly, use widgets or shared).
4. **Styling & Animation**: Use Tailwind CSS for standard styling. For any complex or micro-animations, use GSAP to maintain a premium and dynamic user experience.
5. **Quality**: Write clean TypeScript code with appropriate typing. Maintain SEO best practices and responsive layouts.
