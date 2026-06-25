import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function viewSqliteTables() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Listar todas as tabelas do banco
    console.log('\n📋 LISTA DE TABELAS NO BANCO DE DADOS:');
    console.log('='.repeat(50));
    
    const tables = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    );
    
    for (const tableInfo of tables[0]) {
      const tableName = tableInfo.name;
      console.log(`\n📊 TABELA: ${tableName}`);
      console.log('-'.repeat(30));
      
      // Verificar estrutura da tabela
      const structure = await sequelize.query(`PRAGMA table_info(${tableName})`);
      console.log('  Estrutura:');
      structure[0].forEach(column => {
        console.log(`    ${column.name} (${column.type})`);
      });
      
      // Verificar dados da tabela
      const data = await sequelize.query(`SELECT * FROM ${tableName}`);
      console.log(`  \n  Dados (${data[0].length} registros):`);
      
      if (data[0].length > 0) {
        // Mostrar apenas os primeiros 5 registros para não poluir
        const sampleData = data[0].slice(0, 5);
        sampleData.forEach((row, index) => {
          console.log(`    ${index + 1}. ${JSON.stringify(row)}`);
        });
        
        if (data[0].length > 5) {
          console.log(`    ... e mais ${data[0].length - 5} registros`);
        }
      } else {
        console.log('    ⚠️  Tabela vazia');
      }
      
      console.log('');
    }
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao visualizar tabelas:', error);
  }
}

viewSqliteTables();