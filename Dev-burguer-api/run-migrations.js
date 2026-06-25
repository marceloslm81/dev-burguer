import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';
import fs from 'fs';
import path from 'path';

async function runMigrations() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
    
    // Ler todas as migrações
    const migrationsPath = path.join('./src/database/migrations');
    const migrationFiles = fs.readdirSync(migrationsPath).sort();
    
    for (const file of migrationFiles) {
      if (file.endsWith('.cjs')) {
        const migration = await import(path.join(migrationsPath, file));
        console.log(`Executando migração: ${file}`);
        await migration.up(sequelize.getQueryInterface(), Sequelize);
        console.log(`Migração ${file} concluída com sucesso.`);
      }
    }
    
    console.log('Todas as migrações foram executadas com sucesso!');
    await sequelize.close();
    
  } catch (error) {
    console.error('Erro ao executar migrações:', error);
  }
}

runMigrations();