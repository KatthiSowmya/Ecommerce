// const mysql = require("mysql2");

// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root"
// });

// connection.connect(err => {
//   if (err) {
//     console.error("MySQL error:", err);
//     return;
//   }

//   console.log("Connected to MySQL");

//   connection.query(
//     "CREATE DATABASE IF NOT EXISTS ecommerce_db",
//     err => {
//       if (err) return console.error(err);

//       connection.changeUser({ database: "ecommerce_db" }, err => {
//         if (err) return console.error(err);

//         const queries = [

//           `CREATE TABLE IF NOT EXISTS users (
//             id INT AUTO_INCREMENT PRIMARY KEY,
//             name VARCHAR(100),
//             email VARCHAR(100) UNIQUE,
//             password VARCHAR(255),
//             role ENUM('seller','buyer','delivery')
//           )`,

//           `CREATE TABLE IF NOT EXISTS products (
//             id INT AUTO_INCREMENT PRIMARY KEY,
//             seller_id INT,
//             name VARCHAR(100),
//             price DECIMAL(10,2),
//             stock INT,
//             FOREIGN KEY (seller_id) REFERENCES users(id)
//           )`,

//           `CREATE TABLE IF NOT EXISTS orders (
//             // id INT AUTO_INCREMENT PRIMARY KEY,
//             buyer_id INT,
//             total DECIMAL(10,2),
//             status VARCHAR(20),
//             FOREIGN KEY (buyer_id) REFERENCES users(id)
//           )`
//         ];

//         queries.forEach(q => connection.query(q));
//         console.log("Ecommerce tables created");
//       });
//     }
//   );
// });

// module.exports = connection;

const mysql2 = require("mysql2/promise");

let connection = null;

const connect = async () => {
  try {
    connection = await mysql2.createConnection({
      host: "localhost",
      user: "root",
      password: "root",
      database: "ecommerce_db",
    });
    console.log("Database connected successfully");
    return connection;
  } catch (error) {
    console.error(`Database connection error: ${error}`);
    throw error;
  }
};

const getConnection = () => {
  return connection;
};

module.exports = {
  connect,
  getConnection,
};