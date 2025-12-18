const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("interview", "root", "pritam@123", {
  host: "localhost",
  dialect: "mysql",
  port: 3306,
});

const connectDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");
  } catch (error) {
    console.log("Database not connected");
  }
};
module.exports={
    connectDb,
    sequelize
};
