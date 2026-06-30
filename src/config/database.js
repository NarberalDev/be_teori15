import { Sequelize } from "sequelize";

// const sequelize = new Sequelize("teori15_db", "root", "12345", {
//   host: "localhost",
//   dialect: "mysql",
//   logging: false,
// });

const sequelize = new Sequelize("postgresql://neondb_owner:npg_Hfolxna9e3sE@ep-old-dream-ao18hco7-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require")

export default sequelize;
