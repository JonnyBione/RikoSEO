import postgres from "postgres";

async function main() {
  const stringConexao = "postgresql://postgres.sokskmuynndtjthuikgb:Jonny2020%40%21%40@aws-1-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true".replace(/^["']|["']$/g, "");

  try {
    const cliente = postgres(stringConexao, { prepare: false, max: 1 });
    const constraints = await cliente`
      SELECT conname, pg_get_constraintdef(c.oid)
      FROM pg_constraint c
      JOIN pg_namespace n ON n.oid = c.connamespace
      WHERE n.nspname = 'public';
    `;
    console.log("Constraints:", constraints);
    await cliente.end();
  } catch (error) {
    console.error(error);
  }
}

main();
