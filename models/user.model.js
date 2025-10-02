import pool from "../database/connection.js";
import bcrypt from "bcryptjs";

// Crear un nuevo usuario
const createUser = async (nombre, email, password, rol = "usuario") => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES ($1, $2, $3, $4) RETURNING id, nombre, email, rol, activo, created_at",
      [nombre, email, hashedPassword, rol]
    );
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Buscar usuario por email
const findUserByEmail = async (email) => {
  try {
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [
      email,
    ]);
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Buscar usuario por ID
const findUserById = async (id) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre, email, rol, activo, created_at FROM usuarios WHERE id = $1",
      [id]
    );
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Verificar contraseña
const verifyPassword = async (plainPassword, hashedPassword) => {
  try {
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    throw error;
  }
};

// Actualizar último acceso
const updateLastAccess = async (id) => {
  try {
    await pool.query(
      "UPDATE usuarios SET updated_at = CURRENT_TIMESTAMP WHERE id = $1",
      [id]
    );
  } catch (error) {
    throw error;
  }
};

// Obtener todos los usuarios
const getAllUsers = async () => {
  try {
    const result = await pool.query(
      "SELECT id, nombre, email, rol, activo, created_at FROM usuarios ORDER BY created_at DESC"
    );
    return result.rows;
  } catch (error) {
    throw error;
  }
};

export {
  createUser,
  findUserByEmail,
  findUserById,
  verifyPassword,
  updateLastAccess,
  getAllUsers,
};
