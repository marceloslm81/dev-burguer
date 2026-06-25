import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function checkDatabase() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Verificar tabelas existentes
    const tables = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table'"
    );
    
    console.log('\n📋 Tabelas no banco de dados:');
    console.log(tables[0]);
    
    // Verificar estrutura da tabela users se existir
    if (tables[0].some(table => table.name === 'users')) {
      const usersStructure = await sequelize.query('PRAGMA table_info(users)');
      console.log('\n🔍 Estrutura da tabela users:');
      console.log(usersStructure[0]);
    }
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao verificar banco de dados:', error);
  }
}

checkDatabase();