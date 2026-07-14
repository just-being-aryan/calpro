-- DropIndex
DROP INDEX IF EXISTS "foods_name_idx";

-- CreateIndex
CREATE UNIQUE INDEX "foods_name_key" ON "foods"("name");
