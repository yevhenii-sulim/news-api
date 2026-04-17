import { InferInsertModel, InferSelectModel, sql } from 'drizzle-orm';
import { timestamp } from 'drizzle-orm/pg-core';
import { customType } from 'drizzle-orm/pg-core';
import { pgEnum } from 'drizzle-orm/pg-core';
import { numeric } from 'drizzle-orm/pg-core';
import { index } from 'drizzle-orm/pg-core';
import { uniqueIndex } from 'drizzle-orm/pg-core';
import { uuid } from 'drizzle-orm/pg-core';
import { text } from 'drizzle-orm/pg-core';
import { pgTable, varchar } from 'drizzle-orm/pg-core';

const tsvector = customType<{ data: string }>({
  dataType() {
    return 'tsvector';
  },
});

export const worldArticleTable = pgTable(
  'worldArticle',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    external_id: varchar('external_id', { length: 255 }).notNull().default(''),
    link: text('link').notNull(),
    title: text('title').notNull(),
    pub_date: timestamp('pub_date', { withTimezone: true }).notNull(),
    category: varchar('category', { length: 20 }).notNull(),
    description: text('description').notNull(),
    source_name: varchar('source_name', { length: 50 }).notNull(),
    created_at: timestamp('created_at').defaultNow().notNull(),
    search_vector: tsvector('search_vector').generatedAlwaysAs(
      sql`
    to_tsvector(
      'simple',
      coalesce(title, '') || ' ' || coalesce(description, '')
    )
  `
    ),
  },
  t => ({
    uniq: uniqueIndex('world_unique_id_link_source').on(t.link, t.external_id, t.source_name),
    searchGinIdx: index('world_article_search_vector_gin').using('gin', t.search_vector),
    categoryIdx: index('world_article_category_idx').on(t.category),
    sourceNameIdx: index('world_article_source_name_idx').on(t.source_name),
    createdAtIdx: index('world_article_created_at_idx').on(t.created_at),
    pubDateIdx: index('world_article_pub_date_idx').on(t.pub_date),
    categoryPubDateIdx: index('world_article_category_pub_date_idx').on(t.category, t.pub_date),
  })
);

export const ukrArticleTable = pgTable(
  'ukrArticle',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    external_id: varchar('external_id', { length: 255 }).notNull().default(''),
    title: text('title').notNull(),
    link: text('link').notNull(),
    category: text('category').notNull(),
    description: text('description').notNull(),
    source_name: varchar('source_name', { length: 50 }),
    source_icon: text('source_icon'),
    source_url: text('source_url'),
    pub_date: timestamp('pub_date', { withTimezone: true }).notNull(),
    created_at: timestamp('created_at').defaultNow().notNull(),
    search_vector: tsvector('search_vector').generatedAlwaysAs(
      sql`
        to_tsvector(
          'simple',
          coalesce(title, '') || ' ' || coalesce(description, '')
        )
      `
    ),
  },
  t => ({
    uniq: uniqueIndex('ukr_unique_source_link').on(t.link, t.external_id, t.source_url),
    searchGinIdx: index('ukr_article_search_vector_gin').using('gin', t.search_vector),
    categoryIdx: index('ukr_article_category_idx').on(t.category),
    sourceNameIdx: index('ukr_article_source_name_idx').on(t.source_name),
    createdAtIdx: index('ukr_article_created_at_idx').on(t.created_at),
    pubDateIdx: index('ukr_article_pub_date_idx').on(t.pub_date),
    categoryPubDateIdx: index('ukr_article_category_pub_date_idx').on(t.category, t.pub_date),
  })
);

export const rateTypeEnum = pgEnum('rate_type', ['fiat', 'crypto']);

export const rates = pgTable(
  'rates',
  {
    symbol: text('symbol').notNull(),
    type: rateTypeEnum('type').notNull(),
    rate: numeric('rate', { precision: 20, scale: 2 }).notNull(),
    change24h: numeric('change_24h', { precision: 10, scale: 4 }),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  t => ({
    uniqSymbolType: uniqueIndex('rates_symbol_type_uq').on(t.symbol, t.type),
  })
);

export type UkrArticleInsert = InferInsertModel<typeof ukrArticleTable>;
export type UkrArticleSelect = InferSelectModel<typeof ukrArticleTable>;
export type WorldArticleInsert = InferInsertModel<typeof worldArticleTable>;
export type WorldArticleSelect = InferSelectModel<typeof worldArticleTable>;
export type RateInsert = InferInsertModel<typeof rates>;
export type RateSelect = InferSelectModel<typeof rates>;
