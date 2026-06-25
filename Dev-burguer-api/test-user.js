import { Sequelize } from 'sequelize';
import databaseConfig from './src/config/database.cjs';
import User from './src/app/models/User.js';

async function testUserCreation() {
  try {
    const sequelize = new Sequelize(databaseConfig);
    
    // Inicializar o modelo User
    User.init(sequelize);
    
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
    
    // Tentar criar um usuário diretamente
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password_hash: 'hashed_password',
      admin: false
    });
    
    console.log('✅ Usuário criado com sucesso:', testUser.toJSON());
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Erro ao criar usuário:', error);
  }
}

testUserCreation();