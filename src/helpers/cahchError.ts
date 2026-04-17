export function sanitizeError(err: any) {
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
