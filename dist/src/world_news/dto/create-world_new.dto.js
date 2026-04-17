'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.WorldNewsTotalResI = exports.WorldNewsApiResponse = exports.ApiWorldNewsArticle = void 0;
const openapi = require('@nestjs/swagger');
class ApiWorldNewsArticle {
  date;
  title;
  content;
  link;
  isoDate;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      date: { required: false, type: () => String },
      title: { required: false, type: () => String },
      content: { required: false, type: () => String },
      link: { required: false, type: () => String },
      isoDate: { required: false, type: () => String },
    };
  }
}
exports.ApiWorldNewsArticle = ApiWorldNewsArticle;
class WorldNewsApiResponse {
  results;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      results: {
        required: true,
        type: () => [require('./create-world_new.dto').ApiWorldNewsArticle],
      },
    };
  }
}
exports.WorldNewsApiResponse = WorldNewsApiResponse;
class WorldNewsTotalResI {
  total;
  data;
  static _OPENAPI_METADATA_FACTORY() {
    return {
      total: { required: true, type: () => Number },
      data: { required: true, type: () => [Object] },
    };
  }
}
exports.WorldNewsTotalResI = WorldNewsTotalResI;
//# sourceMappingURL=create-world_new.dto.js.map
