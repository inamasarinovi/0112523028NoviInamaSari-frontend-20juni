import express from "express";
import cors from "cors";
import path from "path";
import mahasiswaRoutes from "./routes/mahasiswa.route";
import prodiRoutes from "./routes/prodi.route";
import db from "./config/database";

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

// Agar file di folder uploads bisa diakses oleh frontend
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/prodi", prodiRoutes);
app.use("/api/mahasiswa", mahasiswaRoutes);

db.getConnection()
  .then(() => {
    console.log("Berhasil terhubung ke MySQL");
  })
  .catch((err) => {
    console.log("Gagal koneksi database");
    console.error(err);
  });

app.get("/", (req, res) => {
  res.json({ message: "API Express CRUD berjalan" });
});

export default app;