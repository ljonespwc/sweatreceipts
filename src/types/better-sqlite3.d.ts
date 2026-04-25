declare module "better-sqlite3" {
  interface Statement<T = unknown> {
    all(...params: unknown[]): T[];
    get(...params: unknown[]): T | undefined;
    run(...params: unknown[]): { changes: number; lastInsertRowid: number | bigint };
  }

  interface Database {
    pragma(source: string): unknown;
    prepare<T = unknown>(source: string): Statement<T>;
    exec(source: string): Database;
    transaction<T extends (...args: unknown[]) => unknown>(fn: T): T;
    close(): void;
  }

  const Database: {
    new (path: string): Database;
  };

  export default Database;
}
