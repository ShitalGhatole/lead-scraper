/*
  Warnings:

  - You are about to drop the column `email` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Lead` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[website]` on the table `Lead` will be added. If there are existing duplicate values, this will fail.
  - Made the column `website` on table `Lead` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Lead_email_key";

-- AlterTable
ALTER TABLE "Lead" DROP COLUMN "email",
DROP COLUMN "name",
DROP COLUMN "phone",
ADD COLUMN     "emails" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "phones" TEXT[] DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "website" SET NOT NULL,
ALTER COLUMN "source" SET DEFAULT 'Hunter';

-- CreateIndex
CREATE UNIQUE INDEX "Lead_website_key" ON "Lead"("website");
