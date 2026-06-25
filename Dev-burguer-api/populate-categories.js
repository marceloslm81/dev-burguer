import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function populateCategories() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Verificar se já existem categorias
    const existingCategories = await sequelize.query('SELECT COUNT(*) as count FROM categories');
    
    if (existingCategories[0][0].count > 0) {
      console.log(`✅ Já existem ${existingCategories[0][0].count} categorias no banco.`);
      
      // Listar categorias existentes
      const categories = await sequelize.query('SELECT * FROM categories');
      console.log('📋 Categorias existentes:');
      categories[0].forEach((cat, index) => {
        console.log(`   ${index + 1}. ${cat.name} (${cat.path})`);
      });
      
      await sequelize.close();
      return;
    }
    
    console.log('🔄 Inserindo categorias...');
    
    // Inserir categorias
    await sequelize.query(`
      INSERT INTO categories (name, path, created_at, updated_at)
      VALUES 
        ('Lanches', 'lanches', datetime('now'), datetime('now')),
        ('Bebidas', 'bebidas', datetime('now'), datetime('now')),
        ('Sobremesas', 'sobremesas', datetime('now'), datetime('now')),
        ('Combos', 'combos', datetime('now'), datetime('now'))
    `);
    
    console.log('✅ 4 categorias inseridas com sucesso!');
    console.log('   🍔 Lanches');
    console.log('   🥤 Bebidas');
    console.log('   🍰 Sobremesas');
    console.log('   📦 Combos');
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao popular categorias:', error);
  }
}

populateCategories();