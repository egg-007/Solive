import { ChantierStatus, IncidentSeverity, IncidentStatus, PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Day 1 seed dataset (decision D5). Local development only:
 * these accounts exist so every business rule can be demonstrated.
 */
async function main(): Promise<void> {
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@solive.local' },
    update: {},
    create: { email: 'admin@solive.local', passwordHash, firstName: 'Admin', lastName: 'Solive', role: Role.ADMIN },
  });
  const conducteur = await prisma.user.upsert({
    where: { email: 'conducteur@solive.local' },
    update: {},
    create: { email: 'conducteur@solive.local', passwordHash, firstName: 'Karim', lastName: 'Conducteur', role: Role.CONDUCTEUR },
  });
  const chef1 = await prisma.user.upsert({
    where: { email: 'chef1@solive.local' },
    update: {},
    create: { email: 'chef1@solive.local', passwordHash, firstName: 'Yassine', lastName: 'Chef', role: Role.CHEF_CHANTIER },
  });
  const chef2 = await prisma.user.upsert({
    where: { email: 'chef2@solive.local' },
    update: {},
    create: { email: 'chef2@solive.local', passwordHash, firstName: 'Sara', lastName: 'Chef', role: Role.CHEF_CHANTIER },
  });
  void admin;

  // Reset demo chantiers so re-running the seed stays predictable.
  await prisma.chantier.deleteMany({ where: { createdById: conducteur.id } });

  const orangers = await prisma.chantier.create({
    data: {
      name: 'Résidence Les Orangers', city: 'Casablanca', status: ChantierStatus.EN_COURS,
      startDate: new Date('2026-11-02'), chefId: chef1.id, createdById: conducteur.id,
      lots: { create: [
        { name: 'Terrassement', budgetPrevu: 450000, progress: 100 },
        { name: 'Gros œuvre', budgetPrevu: 3200000, progress: 50 },
        { name: 'Électricité', budgetPrevu: 780000, progress: 0 },
      ] },
    },
  });
  await prisma.chantier.create({
    data: {
      name: 'Pont de la Rocade', city: 'Rabat', status: ChantierStatus.PLANIFIE,
      startDate: new Date('2027-01-11'), chefId: chef2.id, createdById: conducteur.id,
      lots: { create: [
        { name: 'Terrassement', budgetPrevu: 900000, progress: 0 },
        { name: 'Gros œuvre', budgetPrevu: 5400000, progress: 0 },
      ] },
    },
  });
  await prisma.chantier.create({
    data: {
      name: 'Centre logistique Sud', city: 'Agadir', status: ChantierStatus.TERMINE,
      startDate: new Date('2026-03-02'), endDate: new Date('2026-11-20'),
      chefId: chef1.id, createdById: conducteur.id,
      lots: { create: [
        { name: 'Gros œuvre', budgetPrevu: 4100000, progress: 100 },
        { name: 'Plomberie', budgetPrevu: 620000, progress: 100 },
      ] },
    },
  });

  await prisma.rapportJournalier.create({
    data: {
      chantierId: orangers.id, authorId: chef1.id, date: new Date(),
      weather: 'Ensoleillé', workforce: 24, progressObserved: 50,
      comment: 'Coulage de la dalle du 2e étage terminé.',
    },
  });
  await prisma.nonConformite.create({
    data: {
      chantierId: orangers.id, declaredById: chef1.id,
      title: 'Garde-corps manquant au 3e étage',
      description: 'Protection collective absente sur le bord de dalle nord.',
      severity: IncidentSeverity.CRITIQUE, status: IncidentStatus.OUVERTE,
    },
  });
  await prisma.nonConformite.create({
    data: {
      chantierId: orangers.id, declaredById: chef1.id,
      title: 'Signalisation de chantier incomplète',
      description: 'Panneau d\'entrée manquant côté rue.',
      severity: IncidentSeverity.FAIBLE, status: IncidentStatus.CLOTUREE,
      closingComment: 'Signalisation installée et vérifiée sur place.',
      closedById: conducteur.id, closedAt: new Date(),
    },
  });

  console.log('Seed done: 4 users, 3 chantiers, lots, 1 rapport, 2 incidents.');
  console.log('Demo login (local only): conducteur@solive.local / Password123!');
}

main()
  .catch((error: unknown) => { console.error(error); process.exit(1); })
  .finally(() => { void prisma.$disconnect(); });
