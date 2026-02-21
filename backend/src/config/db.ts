import { Sequelize } from 'sequelize';
import { env } from './env';
import { initUserModel } from '../models/User';
import { initProductModel } from '../models/Product';

export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  dialect: 'mysql',
  logging: false,
});

export const initDB = async () => {
  await sequelize.authenticate();
  console.log('MySQL connected');
  
  initUserModel(sequelize);
  initProductModel(sequelize);
  await sequelize.sync({ alter: true });
  console.log('Database synced');
};
