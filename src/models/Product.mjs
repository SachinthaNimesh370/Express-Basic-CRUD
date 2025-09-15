import { DataTypes } from "sequelize";
import  { sequelize }  from "../db.mjs"

export const Product = sequelize.define("Product", {
  p_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  p_price: {
    type: DataTypes.DOUBLE,
    unique: true,
    allowNull: false
  },
  m_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  e_date: {
    type: DataTypes.DATE,
    allowNull: false
  }
});