import pool from "../config/db.js";


export const createUserService = async (prenda, marca, precio, cantidad) => {
    const result = await pool.query(
        "INSERT INTO users (prenda, marca, precio, cantidad) VALUES ($1, $2, $3, $4) RETURNING *",
        [prenda, marca, precio, cantidad]
    );
    return result.rows[0];
};


export const getAllUsersService = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

export const getUserByIdService = async (id) => {
    const result = await pool.query("SELECT * FROM users where id = $1", [id]);
    return result.rows[0];
};


export const updateUserService = async (id, prenda, marca, precio, cantidad) => {
  const result = await pool.query(
    "UPDATE users SET prenda=$1, marca=$2, precio=$3, cantidad=$4 WHERE id=$5 RETURNING *",
    [id, prenda, marca, precio, cantidad]
  );
  return result.rows[0];
};

export const deleteUserService = async (id) => {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};
