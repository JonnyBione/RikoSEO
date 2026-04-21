

import { bd } from "./index";
import { sql } from "drizzle-orm";
import { historicoRanking } from "./schema";

async function clearMock() {
  console.log("Apagando dados MOCK / ESTIMATIVA...");

  // Apagar historicoRanking com fonte="ESTIMATIVA"
  const delRanking = await bd.delete(historicoRanking).where(sql`fonte = 'ESTIMATIVA'`);
  console.log(`Historico Ranking 'ESTIMATIVA' deletado.`);

  console.log("Limpando keywords geradas por mock - não necessário se não salvaram no BD");
  
  process.exit(0);
}

clearMock().catch(console.error);
