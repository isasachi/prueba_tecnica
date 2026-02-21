import { Model, DataTypes, Sequelize } from 'sequelize';
import bcrypt from 'bcrypt';

interface UserAttributes {
  id: number;
  name: string;
  lastname: string;
  email: string;
  phone: string;
  document: string;
  country: string;
  date_register: Date;
  gender: string;
  rol: number;
  password_hash: string;
}

interface UserCreationAttributes extends Omit<UserAttributes, 'id'> {}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: number;
  declare name: string;
  declare lastname: string;
  declare email: string;
  declare phone: string;
  declare document: string;
  declare country: string;
  declare date_register: Date;
  declare gender: string;
  declare rol: number;
  declare password_hash: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;

  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password_hash);
  }

  toSafeJSON() {
    const { password_hash, ...rest } = this.get({ plain: true }) as UserAttributes;
    return rest;
  }
}

export const initUserModel = (sequelize: Sequelize) => {
  User.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(100), allowNull: false },
      lastname: { type: DataTypes.STRING(100), allowNull: false },
      email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
      phone: { type: DataTypes.STRING(20), allowNull: false },
      document: { type: DataTypes.STRING(30), allowNull: false },
      country: { type: DataTypes.STRING(100), allowNull: false },
      date_register: { type: DataTypes.DATE, allowNull: false },
      gender: { type: DataTypes.STRING(20), allowNull: false },
      rol: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 },
      password_hash: { type: DataTypes.STRING(255), allowNull: false },
    },
    {
      sequelize,
      tableName: 'users',
      hooks: {
        beforeCreate: async (user: User) => {
          user.password_hash = await bcrypt.hash(user.password_hash, 10);
        },
        beforeUpdate: async (user: User) => {
          if (user.changed('password_hash')) {
            user.password_hash = await bcrypt.hash(user.password_hash, 10);
          }
        },
      },
    }
  );
  return User;
};
