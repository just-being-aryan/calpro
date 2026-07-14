import { runImport } from './run-import.js';
import { UsdaImporter } from '../importers/usda-importer.js';
import { prisma } from '../../../lib/prisma.js';

const result = await runImport(new UsdaImporter());
console.warn(`USDA dataset imported: ${result.imported} imported, ${result.skipped} skipped.`);

await prisma.$disconnect();
