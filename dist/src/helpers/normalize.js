'use strict';
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.makeExternalIdFromLink = makeExternalIdFromLink;
exports.normalizeApiArticle = normalizeApiArticle;
exports.normalizeUkrRssItem = normalizeUkrRssItem;
const crypto_1 = __importDefault(require('crypto'));
function makeExternalIdFromLink(link) {
  return crypto_1.default
    .createHash('sha256')
    .update(link.trim().toLowerCase())
    .digest('hex')
    .slice(0, 48);
}
function parseRssPubDate(value) {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}
function detectSourceName(url) {
  const hostname = new URL(url).hostname;
  if (hostname.includes('dw.com')) return 'DW';
  if (hostname.includes('theguardian.com')) return 'The Guardian';
  if (hostname.includes('bbc.com') || hostname.includes('bbc.co.uk')) return 'BBC';
  if (hostname.includes('pravda.com.ua')) return 'Українська правда';
  return hostname;
}
function normalizeApiArticle(raw) {
  const rawDate = raw.isoDate ?? raw.date;
  if (!raw.link || !raw.title || !rawDate) {
    return null;
  }
  const sourceName = detectSourceName(raw.link);
  return {
    external_id: raw.title,
    link: raw.link,
    title: raw.title,
    pub_date: parseRssPubDate(rawDate),
    description: raw.content ?? '',
    category: 'world',
    source_name: sourceName,
  };
}
function getArticleTitle(item) {
  if (item.title && item.title.trim()) {
    return item.title.trim();
  }
  if (item.contentSnippet && item.contentSnippet.trim()) {
    return item.contentSnippet.trim().slice(0, 120);
  }
  return null;
}
function normalizeUkrRssItem(raw, feed) {
  const title = getArticleTitle(raw);
  if (!title) return null;
  if (!raw.contentSnippet) return null;
  if (!raw.link) return null;
  return {
    title,
    link: raw.link,
    description: raw.contentSnippet,
    pub_date: parseRssPubDate(raw.pubDate),
    category: 'world',
    source_name: feed.title ?? null,
    source_icon: feed.image?.url ?? null,
    source_url: feed.link ?? null,
  };
}
//# sourceMappingURL=normalize.js.map
