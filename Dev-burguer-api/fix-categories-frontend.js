import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function fixCategoriesForFrontend() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Primeiro, apagar categorias existentes (se houver)
    console.log('🔄 Limpando categorias existentes...');
    await sequelize.query('DELETE FROM categories');
    
    // Inserir categorias que correspondem ao frontend
    console.log('🔄 Inserindo categorias compatíveis com o frontend...');
    
    await sequelize.query(`
      INSERT INTO categories (name, path, created_at, updated_at)
      VALUES 
        ('Hambúrgueres', 'hamburguer', datetime('now'), datetime('now')),
        ('Bebidas', 'bebidas', datetime('now'), datetime('now')),
        ('Sobremesas', 'sobremesas', datetime('now'), datetime('now')),
        ('Entradas', 'entradas', datetime('now'), datetime('now'))
    `);
    
    console.log('✅ 4 categorias inseridas com sucesso!');
    console.log('   🍔 Hambúrgueres (hamburguer)');
    console.log('   🥤 Bebidas (bebidas)');
    console.log('   🍰 Sobremesas (sobremesas)');
    console.log('   🍟 Entradas (entradas)');
    
    console.log('\n📋 Verificando categorias no banco:');
    const categories = await sequelize.query('SELECT * FROM categories ORDER BY id');
    
    categories[0].forEach((cat, index) => {
      console.log(`   ${index + 1}. ${cat.name} - slug: ${cat.path}`);
    });
    
    console.log('\n🎯 AGORA AS CATEGORIAS DEVEM APARECER NA HOME!');
    console.log('💡 Os slugs (path) agora correspondem ao esperado pelo frontend.');
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao corrigir categorias:', error);
  }
}

fixCategoriesForFrontend();