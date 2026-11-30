# DogWorld database

Apply the [root instructions](../../AGENTS.md) and the [database contract](../../tech.md#3-бд).

- Define PostgreSQL schemas in `src/schema/`. Generate Drizzle migration files from schema changes and review their SQL.
- Ship schema and migration together. Apply migrations as a separate deploy step.
- Check fresh setup and upgrades from the previous supported schema on test data. Use compatible schema expansion before application deployment when needed.
- Keep deployment credentials outside source and keep real data out of test seeds. Validate a recovery path before irreversible changes.
