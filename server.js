import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import postsRoutes from "./routes/posts.js";
import usersRoutes from "./routes/users.js";

dotenv.config();
const app = express();

app.use(express.json());

// Routes Auth (inscription / connexion)
app.use("/auth", authRoutes);

// Routes Posts
app.use("/posts", postsRoutes);

// recupere tout les utilisateurs
app.use("/users", usersRoutes);

// Lancer serveur
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
