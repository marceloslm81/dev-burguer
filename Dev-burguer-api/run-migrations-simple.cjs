const { Sequelize } = require('sequelize');
const databaseConfig = require('./src/config/database.cjs');
const fs = require('fs');
const path = require('path');

async function runMigrations() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('Conexão com o banco de dados estabelecida com sucesso.');
    
    // Forçar criação das tabelas sincronizando os modelos
    const User = require('./src/app/models/User.js');
    const Product = require('./src/app/models/Product.js');
    const Category = require('./src/app/models/Category.js');
    
    // Sincronizar modelos com o banco de dados (criar tabelas)
    await User.init(sequelize);
    await Product.init(sequelize);
    await Category.init(sequelize);
    
    await sequelize.sync({ force: false }); // force: false para não dropar tabelas existentes
    
    console.log('Tabelas criadas com sucesso!');
    await sequelize.close();
    
  } catch (error) {
    console.error('Erro ao criar tabelas:', error);
  }
}

runMigrations();