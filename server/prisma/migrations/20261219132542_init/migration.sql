-- CreateEnum
CREATE TYPE "Palette" AS ENUM ('indigo', 'teal', 'crimson', 'purple');

-- CreateEnum
CREATE TYPE "FontStyle" AS ENUM ('sans', 'serif', 'rounded');

-- CreateEnum
CREATE TYPE "SkillLevel" AS ENUM ('Beginner', 'Intermediate', 'Advanced');

-- CreateTable
CREATE TABLE "profiles" (
    "id" SERIAL NOT NULL,
    "full_name" VARCHAR(60) NOT NULL DEFAULT '',
    "headline" VARCHAR(80) NOT NULL DEFAULT '',
    "bio" VARCHAR(500) NOT NULL DEFAULT '',
    "email" VARCHAR(255) NOT NULL DEFAULT '',
    "location" VARCHAR(100) NOT NULL DEFAULT '',
    "photo_url" VARCHAR(500) NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "theme_preferences" (
    "id" SERIAL NOT NULL,
    "profile_id" INTEGER NOT NULL,
    "palette" "Palette" NOT NULL DEFAULT 'indigo',
    "font" "FontStyle" NOT NULL DEFAULT 'sans',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "theme_preferences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "skills" (
    "id" SERIAL NOT NULL,
    "profile_id" INTEGER NOT NULL,
    "name" VARCHAR(30) NOT NULL,
    "level" "SkillLevel" NOT NULL,
    "position" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "skills_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "education_entries" (
    "id" SERIAL NOT NULL,
    "profile_id" INTEGER NOT NULL,
    "institution" VARCHAR(100) NOT NULL,
    "field" VARCHAR(100) NOT NULL,
    "start_year" INTEGER NOT NULL,
    "end_year" INTEGER,
    "description" VARCHAR(300) NOT NULL DEFAULT '',
    "position" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "education_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "portfolio_projects" (
    "id" SERIAL NOT NULL,
    "profile_id" INTEGER NOT NULL,
    "title" VARCHAR(60) NOT NULL,
    "description" VARCHAR(300) NOT NULL,
    "technologies" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "live_url" VARCHAR(500) NOT NULL DEFAULT '',
    "repo_url" VARCHAR(500) NOT NULL DEFAULT '',
    "position" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "portfolio_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "portfolio_links" (
    "id" SERIAL NOT NULL,
    "profile_id" INTEGER NOT NULL,
    "label" VARCHAR(30) NOT NULL,
    "url" VARCHAR(500) NOT NULL,
    "position" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "portfolio_links_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "theme_preferences_profile_id_key" ON "theme_preferences"("profile_id");

-- CreateIndex
CREATE INDEX "skills_profile_id_position_idx" ON "skills"("profile_id", "position");

-- CreateIndex
CREATE UNIQUE INDEX "skills_profile_id_name_key" ON "skills"("profile_id", "name");

-- CreateIndex
CREATE INDEX "education_entries_profile_id_position_idx" ON "education_entries"("profile_id", "position");

-- CreateIndex
CREATE INDEX "portfolio_projects_profile_id_position_idx" ON "portfolio_projects"("profile_id", "position");

-- CreateIndex
CREATE INDEX "portfolio_projects_profile_id_created_at_idx" ON "portfolio_projects"("profile_id", "created_at");

-- CreateIndex
CREATE INDEX "portfolio_projects_profile_id_title_idx" ON "portfolio_projects"("profile_id", "title");

-- CreateIndex
CREATE INDEX "portfolio_links_profile_id_position_idx" ON "portfolio_links"("profile_id", "position");

-- AddForeignKey
ALTER TABLE "theme_preferences" ADD CONSTRAINT "theme_preferences_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skills" ADD CONSTRAINT "skills_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "education_entries" ADD CONSTRAINT "education_entries_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "portfolio_projects" ADD CONSTRAINT "portfolio_projects_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "portfolio_links" ADD CONSTRAINT "portfolio_links_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Check constraints added by hand (Prisma cannot define them in the schema)
ALTER TABLE "education_entries"
  ADD CONSTRAINT "education_entries_start_year_check"
  CHECK ("start_year" BETWEEN 1990 AND 2100);

ALTER TABLE "education_entries"
  ADD CONSTRAINT "education_entries_end_year_check"
  CHECK ("end_year" IS NULL OR "end_year" >= "start_year");