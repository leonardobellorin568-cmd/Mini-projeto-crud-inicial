import { Sequelize } from "sequelize";
import 'dotenv/config'

const database = process.env.DB
const user = process.env.DBUSER
const password = process.env.DBPASSWORD


const sequelize = new Sequelize(database, user, password, {
  host: "127.0.0.1",
  dialect: "postgres",
  port: 5432,
});

async function connect() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexao com SQL estabelecida");
  } catch (error) {
    console.error("❌ Error ao conectar no SQL:", error);
  }
}

export { sequelize, connect };
