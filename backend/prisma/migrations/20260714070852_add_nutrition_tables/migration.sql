-- CreateEnum
CREATE TYPE "NutritionSource" AS ENUM ('USDA', 'IFCT', 'FSSAI', 'MANUFACTURER', 'VERIFIED_RECIPE');

-- CreateEnum
CREATE TYPE "FoodCuisine" AS ENUM ('INDIAN', 'INTERNATIONAL', 'OTHER');

-- CreateTable
CREATE TABLE "foods" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT,
    "cuisine" "FoodCuisine" NOT NULL DEFAULT 'INDIAN',
    "isVegetarian" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "foods_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "food_aliases" (
    "id" TEXT NOT NULL,
    "foodId" TEXT NOT NULL,
    "alias" TEXT NOT NULL,

    CONSTRAINT "food_aliases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "nutrition_profiles" (
    "id" TEXT NOT NULL,
    "foodId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "source" "NutritionSource" NOT NULL,
    "sourceRef" TEXT,
    "servingSizeGrams" DOUBLE PRECISION NOT NULL,
    "caloriesPer100g" DOUBLE PRECISION NOT NULL,
    "proteinPer100g" DOUBLE PRECISION NOT NULL,
    "carbsPer100g" DOUBLE PRECISION NOT NULL,
    "fatPer100g" DOUBLE PRECISION NOT NULL,
    "fiberPer100g" DOUBLE PRECISION,
    "isDefault" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "nutrition_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "foods_name_idx" ON "foods"("name");

-- CreateIndex
CREATE INDEX "food_aliases_alias_idx" ON "food_aliases"("alias");

-- CreateIndex
CREATE UNIQUE INDEX "food_aliases_foodId_alias_key" ON "food_aliases"("foodId", "alias");

-- CreateIndex
CREATE INDEX "nutrition_profiles_foodId_idx" ON "nutrition_profiles"("foodId");

-- AddForeignKey
ALTER TABLE "food_aliases" ADD CONSTRAINT "food_aliases_foodId_fkey" FOREIGN KEY ("foodId") REFERENCES "foods"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nutrition_profiles" ADD CONSTRAINT "nutrition_profiles_foodId_fkey" FOREIGN KEY ("foodId") REFERENCES "foods"("id") ON DELETE CASCADE ON UPDATE CASCADE;
