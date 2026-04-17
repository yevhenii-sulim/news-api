CREATE TYPE "public"."rate_type" AS ENUM('fiat', 'crypto');--> statement-breakpoint
CREATE TABLE "rates" (
	"symbol" text NOT NULL,
	"type" "rate_type" NOT NULL,
	"rate" numeric(20, 2) NOT NULL,
	"change_24h" numeric(10, 4),
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ukrArticle" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"external_id" varchar(255) DEFAULT '' NOT NULL,
	"title" text NOT NULL,
	"link" text NOT NULL,
	"category" text NOT NULL,
	"description" text NOT NULL,
	"source_name" varchar(50),
	"source_icon" text,
	"source_url" text,
	"pub_date" timestamp with time zone NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"search_vector" "tsvector" GENERATED ALWAYS AS (
        to_tsvector(
          'simple',
          coalesce(title, '') || ' ' || coalesce(description, '')
        )
      ) STORED
);
--> statement-breakpoint
CREATE TABLE "worldArticle" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"external_id" varchar(255) DEFAULT '' NOT NULL,
	"link" text NOT NULL,
	"title" text NOT NULL,
	"pub_date" timestamp with time zone NOT NULL,
	"category" varchar(20) NOT NULL,
	"description" text NOT NULL,
	"source_name" varchar(50) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"search_vector" "tsvector" GENERATED ALWAYS AS (
    to_tsvector(
      'simple',
      coalesce(title, '') || ' ' || coalesce(description, '')
    )
  ) STORED
);
--> statement-breakpoint
CREATE UNIQUE INDEX "rates_symbol_type_uq" ON "rates" USING btree ("symbol","type");--> statement-breakpoint
CREATE UNIQUE INDEX "ukr_unique_source_link" ON "ukrArticle" USING btree ("link","external_id","source_url");--> statement-breakpoint
CREATE INDEX "ukr_article_search_vector_gin" ON "ukrArticle" USING gin ("search_vector");--> statement-breakpoint
CREATE INDEX "ukr_article_category_idx" ON "ukrArticle" USING btree ("category");--> statement-breakpoint
CREATE INDEX "ukr_article_source_name_idx" ON "ukrArticle" USING btree ("source_name");--> statement-breakpoint
CREATE INDEX "ukr_article_created_at_idx" ON "ukrArticle" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "ukr_article_pub_date_idx" ON "ukrArticle" USING btree ("pub_date");--> statement-breakpoint
CREATE INDEX "ukr_article_category_pub_date_idx" ON "ukrArticle" USING btree ("category","pub_date");--> statement-breakpoint
CREATE UNIQUE INDEX "world_unique_id_link_source" ON "worldArticle" USING btree ("link","external_id","source_name");--> statement-breakpoint
CREATE INDEX "world_article_search_vector_gin" ON "worldArticle" USING gin ("search_vector");--> statement-breakpoint
CREATE INDEX "world_article_category_idx" ON "worldArticle" USING btree ("category");--> statement-breakpoint
CREATE INDEX "world_article_source_name_idx" ON "worldArticle" USING btree ("source_name");--> statement-breakpoint
CREATE INDEX "world_article_created_at_idx" ON "worldArticle" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "world_article_pub_date_idx" ON "worldArticle" USING btree ("pub_date");--> statement-breakpoint
CREATE INDEX "world_article_category_pub_date_idx" ON "worldArticle" USING btree ("category","pub_date");