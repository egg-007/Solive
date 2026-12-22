# Solive — Backend API (Part 1)

NestJS + TypeScript (strict) REST API for construction site tracking:
users/roles, chantiers, lots techniques, rapports journaliers, non-conformités.
PostgreSQL + Prisma persistence, JWT auth, DTO validation, Jest/Supertest tests.

Day 1 design (model, rules RM-01..RM-05, backlog, decisions) lives in
`../solive-day-1-model-and-backlog.md`.

## Setup
```bash
cp .env.example .env        # adjust DATABASE_URL / JWT_SECRET
npm install
npm run prisma:generate
npm run prisma:migrate      # creates tables (needs PostgreSQL running)
npm run seed                # demo users/chantiers (local only)
npm run start:dev
```
API base: `http://localhost:3000/api` — health check: `GET /api/health`.

## Demo accounts (seed, local only)
| Email | Role | Password |
|---|---|---|
| admin@solive.local | ADMIN | Password123! |
| conducteur@solive.local | CONDUCTEUR | Password123! |
| chef1@solive.local | CHEF_CHANTIER | Password123! |
| chef2@solive.local | CHEF_CHANTIER | Password123! |

## Checks
```bash
npm run lint
npm run test
npm run test:e2e
npm run build
```

## Roadmap status
- [x] J1 Domain model, rules, backlog, decisions
- [x] J2 Skeleton: strict TS, modules, enums/contracts, Prisma schema, seed
- [ ] J3 Users + JWT login / me
- [ ] J4 Guards, @Roles(), CORS hardening
- [ ] J5 Chantiers CRUD + validation + pagination
- [ ] J6 Lots + global progress + custom pipe
- [ ] J7 Logging/transform interceptors + health
- [ ] J8 Rapports with assignment control
- [ ] J9 Incidents declare/close workflow
- [ ] J10 Tests, Swagger/README, final checks
