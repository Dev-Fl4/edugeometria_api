import connection from "../db/connection.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import crypto from "crypto";
dotenv.config();
const authService = {
  registerService: async (data, expirationHours = 24) => {
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM user WHERE user.email = ?",
        [data.email]
      );
      if (rows.length !== 0) {
        throw "User Already register";
      }
      const token = crypto.randomBytes(32).toString("hex");
      const expiration = new Date(Date.now() + expirationHours * 3600 * 1000);
      const expirationSQL = expiration
        .toISOString()
        .slice(0, 19)
        .replace("T", " ");

      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
      const verificationLink = `https://edugeometriaapi-production.up.railway.app/auth/verify-token?token=${token}`;
    await transporter.sendMail({
      from: `"Mi App" <${process.env.EMAIL_USER}>`,
      to: data.email,
      subject: "Verifica tu correo",
      html: `
        <h3>Verifica tu cuenta</h3>
        <p>Haz clic en el enlace para confirmar tu correo (expira en ${expirationHours} horas):</p>
        <a href="${verificationLink}">${verificationLink}</a>
      `
    });
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const [userRows] = await connection.execute(
        "INSERT INTO user (name, password, plan, email, verify, verification_token, token_expiration) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          data.name,
          hashedPassword,
          data.plan,
          data.email,
          0,
          token,
          expirationSQL,
        ]
      );

      return {
        message: "user register succesfully",
        userId: userRows.insertId,
      };
    } catch (error) {
      throw error;
    }
  },
  loginService: async (data) => {
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM user WHERE user.email = ?",
        [data.email]
      );
      if (rows.length === 0) {
        throw "User not found";
      }

      const match = await bcrypt.compare(data.password, rows[0].password);
      if (!match) {
        throw "Incorrect Password";
      }

      const token = jwt.sign(
        { name: rows[0].name, id: rows[0].id },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "5d" }
      );
      return { token, user_id: rows[0].id, verify: rows[0].verify };
    } catch (error) {
      throw error;
    }
  },
  userData: async (user_id) => {
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM user WHERE user.id = ?",
        [user_id]
      );
      return [rows[0].name, rows[0].ga, rows[0].ge, rows[0].tg];
    } catch (error) {
      throw error;
    }
  },
  checkEmailService: async (email) => {
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM user WHERE user.email = ?",
        [email]
      );
      if (rows.length > 0) {
        return { exists: true };
      } else {
        return { exists: false };
      }
    } catch (error) {
      throw error;
    }
  },
  verifyEmail: async (data) => {
    try {
      const [rows] = await connection.execute(
        "SELECT id FROM user WHERE verification_token = ? AND token_expiration > NOW() LIMIT 1",
        [data.token]
      );
      if (rows.length === 0) {
        throw new Error("Token inválido o expirado");
      }

      await connection.execute(
        "UPDATE user SET verify = 1, verification_token = NULL, token_expiration = NULL WHERE id = ?",
        [rows[0].id]
      );

      return { message: "✅ Tu correo ha sido verificado correctamente" };
    } catch (error) {
      throw error;
    }
  },
};

export default authService;
