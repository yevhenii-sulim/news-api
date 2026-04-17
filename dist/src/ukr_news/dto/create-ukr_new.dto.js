'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.UkrNewsTotalResI = exports.UkrNewsApiResponse = exports.ApiUkrNewsArticle = void 0;
const openapi = require('@nestjs/swagger');
class ApiUkrNewsArticle {
  link;
  title;
  contentSnippet;
  pubDate;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      link: { required: true, type: () => String },
      title: { required: true, type: () => String },
      contentSnippet: { required: true, type: () => String },
      pubDate: { required: true, type: () => String },
    };
  }
}
exports.ApiUkrNewsArticle = ApiUkrNewsArticle;
class UkrNewsApiResponse {
  items;
  link;
  title;
  image;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      items: { required: true, type: () => [require('./create-ukr_new.dto').ApiUkrNewsArticle] },
      link: { required: true, type: () => String },
      title: { required: true, type: () => String },
      image: {
        required: true,
        type: () => ({
          url: { required: true, type: () => String },
          title: { required: true, type: () => String },
          link: { required: true, type: () => String },
        }),
      },
    };
  }
}
exports.UkrNewsApiResponse = UkrNewsApiResponse;
class UkrNewsTotalResI {
  total;
  data;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      total: { required: true, type: () => Number },
      data: { required: true, type: () => [Object] },
    };
  }
}
exports.UkrNewsTotalResI = UkrNewsTotalResI;
//# sourceMappingURL=create-ukr_new.dto.js.map
