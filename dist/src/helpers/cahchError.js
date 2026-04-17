'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.sanitizeError = sanitizeError;
function sanitizeError(err) {
  if (err?.command?.args) {
    return {
      ...err,
      command: {
        name: err.command.name,
        args: ['<redacted>'],
      },
    };
  }
  return err;
}
//# sourceMappingURL=cahchError.js.map
