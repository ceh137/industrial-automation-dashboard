# Take-home assignment 

Frontend: Industrial Automation Dashboard

Author: Arsenii Baibakov

## Contents:
* Overview
  * Framework choice
  * Packages used
  * Structure
* Functionality  
* API layer and Models
  * DTOs and Models
  * API error handling
* Composables
* Charts
* How to Run
* How to improve?

## Overview

This application is a dashboard for industrial automation. 
It allows user to get insights into data coming from industrial equipment.

**Goals I tried to achieve:**
* Fully functional - with small changes and adjustments can become an MVP.
* Great user experience - UI must be fast, responsive and pleasant to interact with. At the end of the day **we are building it for the user**
* Developer experience - code should be easy to understand, modular and based on principles that are carried throughout the app.
* Visual appeal - we all love dashboards that look good.

### Framework choice (Vue.js)

I chose **Vue.js** with the Composition API for the following reasons:

* Vue's reactivity principles make state management a breeze and also reduce boilerplate.
* Its compiler performs optimizations during build time, generates very efficient render functions etc.
* Its composition API allows for better code organization through composables, making logic reusable.

### Packages

I'm very selective about dependencies in my production projects, as each package is a bundle size and maintenance overhead, not even mentioning potential security risks. 
So every package included here has a clear mission and is actively maintained.

#### Vue Router, Pinia
Official Vue libraries recommended by the core team - Vue Router provides SPA routing while Pinia offers lightweight state management.

#### Shadcn-Vue
Very versatile UI library. Main feature is that you own the code it provides, this allows you to make changes easily and customize limitlessly while having sane defaults to bootstrap an application.

#### ECharts
Made by Apache, this is a chart library giving extreme (for JS) performance and great customization opportunities.
Was selected for this project because it can handle millions of data points, which is crucial for data oriented application.

#### Tailwind CSS, Lucide Icons
Probably no need to introduce these. Go-to solutions for the majority of projects out there - great tools.

#### VeeValidate & Zod
Form handling always requires a lot of work, especially correctly implemented validation. 
Combination of these two libraries makes this a breeze while not adding any constraints.
Was used in AssetForm.vue component to handle form validation.

#### Luxon
We all know how JavaScript Date is ... not very friendly.
So this one comes to replace native Date in this project. Provides great tooling around timestamps and durations.

#### ofetch
It's a modern wrapper of `fetch` with interceptor supports and better error handling

#### neverthrow
JavaScript has no typed errors, and when project grow it can become a burden. This package makes error handling explicit, type-safe and removes Exceptions.


## Project Structure

- /api: Service layer with typed API clients for each endpoint (assets, heat, storage, electricity) and
  centralized error handling
- /components: Organized into /assets (related to Assets), /filters (time/asset selection), /info_cards (dashboard
  widgets), and /ui (reusable design system)
- /composables: Reusable composition functions for API requests, chart configurations, and data fetching logic
- /models: Separate DTO (API wire format) and domain model types with mapper functions for transformation
- /pages: Route-level page components
- /router: Vue Router configuration with route definitions
- /stores: Pinia stores for global state (for now only auth as example)
- /utils: Shared utilities (chart themes, color palettes)
- /lib: Added by shadcn, its own utils

## Features

#### **Dashboard**
Five information cards displaying all the information:

* Heat production
* Heat consumption
* Storage state
* Charge/Discharge info
* Electricity Prices

#### Data visualizations
Time series lines charts and bar charts capable of handling millions data points. 
Allows for zooming, scrolling, hiding lines and exploring the data in a convenient way.

#### Filtering
Each card is equipped with filters, be it assets, dates or others. 
This allows the user to remove clutter from view and focus on what matters for him.

#### Assets CRUD (RU actually - Retrieve and Update)
Functionality to view and update assets (in a sheet/drawer). 
Full data validation, error handling from API and focus on UX.

## API layer & Models

Api layer was implemented with separation of concerns in mind. 
Module per each domain (assets.ts, heat-production.ts, storage.ts) 
with shared `ofetch` instance configured with base URL and auth interceptor.

DTOs (Data Transfer Objects) are also separated from Models, uncoupling frontend from API and allowing for ease of use and quick refactor.
DTOs and models are mapped via mappers function `src/models/mappers.ts` This approach provides end to end type safety.

Sometimes, projects also use zod schemas to validate API response.
It indeed makes the app heavier but gives more durability and works nicely if teams are more "separated"

Neverthrow also wraps all the API calls and gives error type safety, without too much of an overhead.

Ofetch global configuration makes use of auth token (here we don't use it but i decided to show as an example)

## Composables

These guys make code reusable throughout the app, also good for business logic encapsulation. 
Usually you want to get rid of complex logic in components - and you move it into composables.

Their names start with 'use'.

All composables return reactive refs and computed values, following best practices for logic reusability
in components.

**useApiRequest**

Generic composable wrapping API calls with loading/error/data states and automatic execution on mount with
manual refetch capability.

**useChartOptions**

Centralized chart configuration composable accepting series data refs and returning reactive ECharts options
with right theme.

**useAssetsHeatProduction**

Business logic driven composable fetching heat production data (current, historical, planned) for selected assets
with reactive filtering.

**useAssetsHeatConsumption**

Fetches heat consumption and forecast data for filtered assets.

**useStorageStateData**

Manages storage state queries (current snapshot + historical data) with automatic refetching when asset/time
filters change.

## Charts

**Theme**

Centralized darkIndustrialTheme object with custom color palette, grid styling, and axis configurations.

**Performance**

Apart from ECharts being very efficient, its a whole job to not wreck it.

I used computed properties that memoize chart options, chart series and others, trying to not create new memory or consume CPU where avoidable.

## How to Run

### Option 1: Prod Preview
#### Prerequisites
Node.js and npm/pnpm/yarn required.

#### Installation
```bash
npm install
```

#### Development Server
```bash
npm run build
```

#### Build
```bash
npm run preview
```

Starts Vite prod server on `localhost:4173`


### Option 2: Development Setup

#### Prerequisites
Node.js and npm/pnpm/yarn required.

#### Installation
```bash
npm install
```

#### Development Server
```bash
npm run dev
```
Starts Vite dev server on `localhost:5173` with hot module replacement.

### Environment Variables

Create a `.env` file in the root directory:
```
VITE_APP_BASE_URL=http://localhost:8000
```

- `VITE_APP_BASE_URL` - API base URL (defaults to backend endpoint if not specified)

### Backend Requirements

The application expects a FastAPI backend running on the specified base URL













