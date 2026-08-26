ALTER TABLE "news_articles"
ADD COLUMN "title_km" TEXT,
ADD COLUMN "summary_km" TEXT,
ADD COLUMN "body_km" JSONB,
ADD COLUMN "seo_title_km" TEXT,
ADD COLUMN "seo_description_km" TEXT;
