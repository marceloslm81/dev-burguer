import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function seedCategories() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Inserir categorias básicas
    const categories = [
      { name: 'Hambúrgueres', created_at: new Date(), updated_at: new Date() },
      { name: 'Bebidas', created_at: new Date(), updated_at: new Date() },
      { name: 'Sobremesas', created_at: new Date(), updated_at: new Date() },
      { name: 'Entradas', created_at: new Date(), updated_at: new Date() }
    ];
    
    for (const category of categories) {
      // Verificar se a categoria já existe
      const existing = await sequelize.query(
        'SELECT id FROM categories WHERE name = ?',
        { replacements: [category.name] }
      );
      
      if (existing[0].length === 0) {
        await sequelize.query(
          'INSERT INTO categories (name, created_at, updated_at) VALUES (?, ?, ?)',
          { replacements: [category.name, category.created_at, category.updated_at] }
        );
        console.log(`✅ Categoria "${category.name}" inserida com sucesso.`);
      } else {
        console.log(`ℹ️  Categoria "${category.name}" já existe.`);
      }
    }
    
    // Verificar categorias inseridas
    const result = await sequelize.query('SELECT * FROM categories');
    console.log(`\n📊 Total de categorias no banco: ${result[0].length}`);
    
    if (result[0].length > 0) {
      console.log('📋 Categorias cadastradas:');
      result[0].forEach((cat, index) => {
        console.log(`   ${index + 1}. ${cat.name} (ID: ${cat.id})`);
      });
    }
    
    await sequelize.close();
    console.log('\n🎉 Seed de categorias concluído com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro ao inserir categorias:', error);
  }
}

seedCategories();