import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';

async function checkOrdersTables() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Verificar se a tabela orders existe
    const ordersTable = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='orders'"
    );
    
    if (ordersTable[0].length === 0) {
      console.log('❌ Tabela orders NÃO existe no banco de dados.');
      console.log('💡 É necessário executar as migrações para criar a tabela.');
    } else {
      console.log('✅ Tabela orders existe no banco de dados.');
      
      // Verificar estrutura da tabela orders
      const ordersStructure = await sequelize.query('PRAGMA table_info(orders)');
      console.log('\n🔍 Estrutura da tabela orders:');
      ordersStructure[0].forEach(column => {
        console.log(`   ${column.name} (${column.type})`);
      });
    }
    
    // Verificar se a tabela order_items existe
    const orderItemsTable = await sequelize.query(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='order_items'"
    );
    
    if (orderItemsTable[0].length === 0) {
      console.log('\n❌ Tabela order_items NÃO existe no banco de dados.');
    } else {
      console.log('\n✅ Tabela order_items existe no banco de dados.');
      
      // Verificar estrutura da tabela order_items
      const orderItemsStructure = await sequelize.query('PRAGMA table_info(order_items)');
      console.log('🔍 Estrutura da tabela order_items:');
      orderItemsStructure[0].forEach(column => {
        console.log(`   ${column.name} (${column.type})`);
      });
    }
    
    // Verificar se há pedidos na tabela
    const orders = await sequelize.query('SELECT * FROM orders');
    console.log(`\n📊 Total de pedidos encontrados: ${orders[0].length}`);
    
    if (orders[0].length > 0) {
      console.log('📋 Pedidos encontrados:');
      orders[0].forEach((order, index) => {
        console.log(`   ${index + 1}. ID: ${order.id}, Cliente: ${order.user_name}, Status: ${order.status}, Total: R$ ${order.total}`);
      });
    } else {
      console.log('ℹ️  Tabela orders está vazia. Não há pedidos cadastrados.');
    }
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao verificar tabelas de pedidos:', error);
  }
}

checkOrdersTables();