'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.rates = exports.rateTypeEnum = exports.ukrArticleTable = exports.worldArticleTable = void 0;
const drizzle_orm_1 = require('drizzle-orm');
const pg_core_1 = require('drizzle-orm/pg-core');
const pg_core_2 = require('drizzle-orm/pg-core');
const pg_core_3 = require('drizzle-orm/pg-core');
const pg_core_4 = require('drizzle-orm/pg-core');
const pg_core_5 = require('drizzle-orm/pg-core');
const pg_core_6 = require('drizzle-orm/pg-core');
const pg_core_7 = require('drizzle-orm/pg-core');
const pg_core_8 = require('drizzle-orm/pg-core');
const pg_core_9 = require('drizzle-orm/pg-core');
const tsvector = (0, pg_core_2.customType)({
  dataType() {
    return 'tsvector';
  },
});
exports.worldArticleTable = (0, pg_core_9.pgTable)(
  'worldArticle',
  {
    id: (0, pg_core_7.uuid)('id').defaultRandom().primaryKey(),
    external_id: (0, pg_core_9.varchar)('external_id', { length: 255 }).notNull().default(''),
    link: (0, pg_core_8.text)('link').notNull(),
    title: (0, pg_core_8.text)('title').notNull(),
    pub_date: (0, pg_core_1.timestamp)('pub_date', { withTimezone: true }).notNull(),
    category: (0, pg_core_9.varchar)('category', { length: 20 }).notNull(),
    description: (0, pg_core_8.text)('description').notNull(),
    source_name: (0, pg_core_9.varchar)('source_name', { length: 50 }).notNull(),
    created_at: (0, pg_core_1.timestamp)('created_at').defaultNow().notNull(),
    search_vector: tsvector('search_vector').generatedAlwaysAs((0, drizzle_orm_1.sql)`
    to_tsvector(
      'simple',
      coalesce(title, '') || ' ' || coalesce(description, '')
    )
  `),
  },
  t => ({
    uniq: (0, pg_core_6.uniqueIndex)('world_unique_id_link_source').on(
      t.link,
      t.external_id,
      t.source_name
    ),
    searchGinIdx: (0, pg_core_5.index)('world_article_search_vector_gin').using(
      'gin',
      t.search_vector
    ),
    categoryIdx: (0, pg_core_5.index)('world_article_category_idx').on(t.category),
    sourceNameIdx: (0, pg_core_5.index)('world_article_source_name_idx').on(t.source_name),
    createdAtIdx: (0, pg_core_5.index)('world_article_created_at_idx').on(t.created_at),
    pubDateIdx: (0, pg_core_5.index)('world_article_pub_date_idx').on(t.pub_date),
    categoryPubDateIdx: (0, pg_core_5.index)('world_article_category_pub_date_idx').on(
      t.category,
      t.pub_date
    ),
  })
);
exports.ukrArticleTable = (0, pg_core_9.pgTable)(
  'ukrArticle',
  {
    id: (0, pg_core_7.uuid)('id').defaultRandom().primaryKey(),
    external_id: (0, pg_core_9.varchar)('external_id', { length: 255 }).notNull().default(''),
    title: (0, pg_core_8.text)('title').notNull(),
    link: (0, pg_core_8.text)('link').notNull(),
    category: (0, pg_core_8.text)('category').notNull(),
    description: (0, pg_core_8.text)('description').notNull(),
    source_name: (0, pg_core_9.varchar)('source_name', { length: 50 }),
    source_icon: (0, pg_core_8.text)('source_icon'),
    source_url: (0, pg_core_8.text)('source_url'),
    pub_date: (0, pg_core_1.timestamp)('pub_date', { withTimezone: true }).notNull(),
    created_at: (0, pg_core_1.timestamp)('created_at').defaultNow().notNull(),
    search_vector: tsvector('search_vector').generatedAlwaysAs((0, drizzle_orm_1.sql)`
        to_tsvector(
          'simple',
          coalesce(title, '') || ' ' || coalesce(description, '')
        )
      `),
  },
  t => ({
    uniq: (0, pg_core_6.uniqueIndex)('ukr_unique_source_link').on(
      t.link,
      t.external_id,
      t.source_url
    ),
    searchGinIdx: (0, pg_core_5.index)('ukr_article_search_vector_gin').using(
      'gin',
      t.search_vector
    ),
    categoryIdx: (0, pg_core_5.index)('ukr_article_category_idx').on(t.category),
    sourceNameIdx: (0, pg_core_5.index)('ukr_article_source_name_idx').on(t.source_name),
    createdAtIdx: (0, pg_core_5.index)('ukr_article_created_at_idx').on(t.created_at),
    pubDateIdx: (0, pg_core_5.index)('ukr_article_pub_date_idx').on(t.pub_date),
    categoryPubDateIdx: (0, pg_core_5.index)('ukr_article_category_pub_date_idx').on(
      t.category,
      t.pub_date
    ),
  })
);
exports.rateTypeEnum = (0, pg_core_3.pgEnum)('rate_type', ['fiat', 'crypto']);
exports.rates = (0, pg_core_9.pgTable)(
  'rates',
  {
    symbol: (0, pg_core_8.text)('symbol').notNull(),
    type: (0, exports.rateTypeEnum)('type').notNull(),
    rate: (0, pg_core_4.numeric)('rate', { precision: 20, scale: 2 }).notNull(),
    change24h: (0, pg_core_4.numeric)('change_24h', { precision: 10, scale: 4 }),
    updatedAt: (0, pg_core_1.timestamp)('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  t => ({
    uniqSymbolType: (0, pg_core_6.uniqueIndex)('rates_symbol_type_uq').on(t.symbol, t.type),
  })
);
//# sourceMappingURL=schema.js.map
