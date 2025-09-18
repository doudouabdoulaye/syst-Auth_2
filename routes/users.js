import express from "express";
import users from "../models/user.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Route protégée : retourne tous les utilisateurs
router.get("/", authMiddleware, (req, res) => {
  // On ne renvoie pas les mots de passe pour la sécurité
  const safeUsers = users.map(u => ({
    id: u.id,
    username: u.username,
    email: u.email
  }));
  res.json(safeUsers);
});

export default router;
