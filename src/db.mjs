import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("express_crud", "root", "123123", {
  host: "localhost",
  port: 3307,
  dialect: "mysql",
  logging: false
});

export const connectDB = async ()                                                                                                            => {
  try {
    await sequelize.authenticate();
    console.log("MySQL Connected");
  } catch (error) {
    console.error("DB Connection Failed:", error.message);
  }
};
