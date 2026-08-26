-- Add media library organization fields.
CREATE TABLE "media_folders" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "parent_id" UUID,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "media_folders_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "media_tags" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "color" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "media_tags_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "media_tag_on_media" (
    "media_id" UUID NOT NULL,
    "tag_id" UUID NOT NULL,

    CONSTRAINT "media_tag_on_media_pkey" PRIMARY KEY ("media_id","tag_id")
);

ALTER TABLE "media" ADD COLUMN "folder_id" UUID;

CREATE UNIQUE INDEX "media_folders_slug_key" ON "media_folders"("slug");
CREATE INDEX "media_folders_parent_id_idx" ON "media_folders"("parent_id");
CREATE INDEX "media_folders_sort_order_idx" ON "media_folders"("sort_order");
CREATE UNIQUE INDEX "media_tags_slug_key" ON "media_tags"("slug");
CREATE INDEX "media_tag_on_media_tag_id_idx" ON "media_tag_on_media"("tag_id");
CREATE INDEX "media_folder_id_idx" ON "media"("folder_id");
CREATE INDEX "media_created_at_idx" ON "media"("created_at");
CREATE INDEX "media_updated_at_idx" ON "media"("updated_at");
CREATE UNIQUE INDEX "media_usages_media_id_entity_type_entity_id_field_name_key" ON "media_usages"("media_id", "entity_type", "entity_id", "field_name");

ALTER TABLE "media_folders" ADD CONSTRAINT "media_folders_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "media_folders"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_fkey" FOREIGN KEY ("folder_id") REFERENCES "media_folders"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "media_tag_on_media" ADD CONSTRAINT "media_tag_on_media_media_id_fkey" FOREIGN KEY ("media_id") REFERENCES "media"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "media_tag_on_media" ADD CONSTRAINT "media_tag_on_media_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "media_tags"("id") ON DELETE CASCADE ON UPDATE CASCADE;
