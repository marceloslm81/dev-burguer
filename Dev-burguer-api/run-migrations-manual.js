import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';
import fs from 'fs';
import path from 'path';

async function runMigrations() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Ler todas as migrações
    const migrationsPath = path.join('./src/database/migrations');
    const migrationFiles = fs.readdirSync(migrationsPath).sort();
    
    console.log(`📋 Encontradas ${migrationFiles.length} migrações:`);
    
    for (const file of migrationFiles) {
      if (file.endsWith('.cjs')) {
        console.log(`\n🔧 Executando migração: ${file}`);
        
        try {
          // Importar a migração
          const migrationPath = path.join(migrationsPath, file);
          const migration = await import(`file://${migrationPath}`);
          
          // Executar a migração
          await migration.up(sequelize.getQueryInterface(), Sequelize);
          console.log(`✅ Migração ${file} concluída com sucesso.`);
          
        } catch (error) {
          console.error(`❌ Erro na migração ${file}:`, error.message);
          // Continuar com outras migrações mesmo se uma falhar
        }
      }
    }
    
    console.log('\n🎉 Todas as migrações foram processadas!');
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao executar migrações:', error);
  }
}

runMigrations();