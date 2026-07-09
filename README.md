# Plaintes App — React + Spring Boot

This is a full rewrite of the original Django "Plaintes" (citizen complaints management)
project using:

- **Backend:** Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA
- **Frontend:** React 18 (Vite), React Router, Axios, Bootstrap 5

It reproduces all the functionality of the original app: citizen complaint submission,
staff/responsable/administrateur triage, categories, per‑complaint action history,
notifications, role management, and user profiles — with the same 4 roles
(`citoyen`, `employe`, `responsable`, `administrateur`).

## Project structure

```
backend/    Spring Boot REST API (Maven project)
frontend/   React SPA (Vite project)
```

## 1. Running the backend

Requirements: **Java 17+** and **Maven 3.8+** (or use the included `mvnw` if you add one).

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

By default it uses an embedded, file-based **H2 database** (`backend/data/plaintes.mv.db`) —
no setup required. Schema is auto-created/updated on startup (`ddl-auto=update`).

### First run

On the very first run (empty database), the app automatically seeds:
- An administrator account: **username `admin` / password `admin1234`**
- 6 starter categories (Mairie, Entreprise, Service Public, Environnement, Sécurité, Autre)

⚠️ Change the admin password and the JWT secret (`app.jwt.secret` in
`application.properties`) before deploying anywhere real.

### Switching to MySQL

Edit `backend/src/main/resources/application.properties`: comment out the H2
`spring.datasource.*` lines and uncomment the MySQL block, then set your own
username/password. The `mysql-connector-j` driver is already included in `pom.xml`.

### Key REST endpoints

| Method | Endpoint                          | Description                              |
|--------|------------------------------------|-------------------------------------------|
| POST   | /api/auth/register                | Create a citizen account                  |
| POST   | /api/auth/login                   | Login, returns JWT                        |
| GET    | /api/auth/me                      | Current user info                         |
| GET    | /api/dashboard                    | Role-aware dashboard stats                |
| GET    | /api/plaintes                     | List complaints (filters: statut, priorite, categorie, q) |
| POST   | /api/plaintes                     | Submit a complaint (citoyen)              |
| GET    | /api/plaintes/{id}                | Complaint detail + action history         |
| PUT    | /api/plaintes/{id}                | Update complaint (staff only)             |
| DELETE | /api/plaintes/{id}                | Delete (owner or admin)                   |
| POST   | /api/plaintes/{id}/actions        | Add an action / notifies the citizen      |
| GET    | /api/categories                   | List categories (dropdowns)               |
| GET    | /api/categories/admin             | List with complaint counts (admin)        |
| POST/PUT | /api/categories[/{id}]          | Create / update category (admin)          |
| GET    | /api/users                        | List all users (admin)                    |
| GET    | /api/users/assignable             | Staff users assignable to complaints      |
| PUT    | /api/users/{id}/role               | Change a user's role (admin)              |
| GET    | /api/notifications                | List + mark read                          |
| GET    | /api/notifications/unread-count   | Unread badge count                        |
| GET/PUT| /api/profile                      | View/update own profile                   |
| GET    | /api/historique                   | Complaints with full action history       |

All endpoints except `/api/auth/**` require an `Authorization: Bearer <token>` header.

## 2. Running the frontend

Requirements: **Node.js 18+**.

```bash
cd frontend
npm install
npm run dev
```

The app starts on **http://localhost:5173** and talks to the API at
`http://localhost:8080/api` by default.

To point at a different API URL, create `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

### Production build

```bash
npm run build
```

Outputs a static bundle in `frontend/dist/` that you can serve with any static
file host (or behind the Spring Boot app itself, or Nginx, etc.).

## Roles

| Role             | Can do                                                                 |
|------------------|-------------------------------------------------------------------------|
| citoyen          | Submit complaints, view/delete own complaints, view own history         |
| employe          | View all complaints, add actions, update status/priority                |
| responsable      | Same as employe, can be assigned as a complaint's responsable           |
| administrateur   | All of the above + manage categories + manage user roles                |

## Notes on the port from Django

- Django's `User` + `ProfilUtilisateur` (role/telephone/adresse) became the JPA
  entities `User` + `ProfilUtilisateur` (one-to-one), same design as the original.
- Django's session-based auth was replaced with **stateless JWT** auth suited to a
  decoupled SPA + REST API architecture.
- Django's server-rendered templates and `messages` framework were replaced with
  React state/toasts (inline alerts) and client-side routing.
- Business rules (who can edit, who gets notified on status change, etc.) were ported
  as-is into `PlainteService` / `CategorieService` / `UserService`.
