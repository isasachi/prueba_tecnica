import { Model, DataTypes, Sequelize } from 'sequelize';

interface ProductAttributes {
  id: number;
  name: string;
  price: number;
  brand: string;
}

interface ProductCreationAttributes extends Omit<ProductAttributes, 'id'> {}

export class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  declare id: number;
  declare name: string;
  declare price: number;
  declare brand: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

export const initProductModel = (sequelize: Sequelize) => {
  Product.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(120), allowNull: false },
      price: { 
        type: DataTypes.DECIMAL(10, 2), 
        allowNull: false,
        get() {
          const value = this.getDataValue('price');
          return typeof value === 'string' ? parseFloat(value) : value;
        }
      },
      brand: { type: DataTypes.STRING(80), allowNull: false },
    },
    {
      sequelize,
      tableName: 'products',
    }
  );
  return Product;
};
