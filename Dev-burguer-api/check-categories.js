import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function checkCategories() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Verificar se a tabela categories existe
    const tables = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='categories'"
    );
    
    if (tables[0].length === 0) {
      console.log('❌ Tabela categories NÃO existe no banco de dados.');
      console.log('💡 É necessário executar as migrações para criar a tabela.');
    } else {
      console.log('✅ Tabela categories existe no banco de dados.');
      
      // Verificar se há categorias na tabela
      const categories = await sequelize.query('SELECT * FROM categories');
      console.log(`📊 Total de categorias encontradas: ${categories[0].length}`);
      
      if (categories[0].length > 0) {
        console.log('📋 Categorias encontradas:');
        categories[0].forEach((cat, index) => {
          console.log(`   ${index + 1}. ${cat.name} (ID: ${cat.id})`);
        });
      } else {
        console.log('ℹ️  Tabela categories está vazia. Não há categorias cadastradas.');
      }
    }
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao verificar categorias:', error);
  }
}

checkCategories();