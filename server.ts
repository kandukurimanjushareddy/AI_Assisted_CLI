
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { exec } from "child_process";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());
  
  // Security middleware - relaxed for development/iframe
  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  }));

  // API Route for shell execution
  app.post("/api/execute", (req, res) => {
    const { command } = req.body;

    if (!command) {
      return res.status(400).json({ error: "No command provided" });
    }

    // WARNING: This is inherently dangerous. 
    // In a real app, you'd want strict validation or a restricted shell.
    // For this request, we'll execute it as requested.
    exec(command, (error, stdout, stderr) => {
      if (error) {
        return res.status(500).json({ 
          error: error.message,
          stderr: stderr,
          stdout: stdout
        });
      }
      res.json({ 
        stdout: stdout || "Command executed successfully (no output)", 
        stderr: stderr 
      });
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
