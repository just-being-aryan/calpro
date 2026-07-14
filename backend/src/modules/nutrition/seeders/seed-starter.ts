import { runImport } from './run-import.js';
import { StarterSeedImporter } from '../importers/starter-seed-importer.js';
import { prisma } from '../../../lib/prisma.js';

const result = await runImport(new StarterSeedImporter());
console.warn(`Starter dataset seeded: ${result.imported} imported, ${result.skipped} skipped.`);

await prisma.$disconnect();
