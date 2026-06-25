import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function createOrdersTables() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Criar tabela orders
    console.log('\n🔧 Criando tabela orders...');
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL,
        user_name TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pedido Realizado',
        total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL
      )
    `);
    console.log('✅ Tabela orders criada com sucesso.');
    
    // Criar tabela order_items
    console.log('\n🔧 Criando tabela order_items...');
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        product_name TEXT NOT NULL,
        product_price DECIMAL(10, 2) NOT NULL,
        category_name TEXT NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 1,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Tabela order_items criada com sucesso.');
    
    // Verificar se as tabelas foram criadas
    const ordersTable = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='orders'"
    );
    
    const orderItemsTable = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='order_items'"
    );
    
    if (ordersTable[0].length > 0 && orderItemsTable[0].length > 0) {
      console.log('\n🎉 Tabelas de pedidos criadas com sucesso!');
      console.log('   - ✅ Tabela orders: OK');
      console.log('   - ✅ Tabela order_items: OK');
    } else {
      console.log('\n❌ Erro ao criar tabelas de pedidos.');
    }
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao criar tabelas de pedidos:', error);
  }
}

createOrdersTables();