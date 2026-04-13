
import express from 'express';
import cors from 'cors';
import pkg from '@prisma/client';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/projects', async (_, res) => {
  const projects = await prisma.project.findMany();
  res.json(projects);
});

app.post('/api/projects', async (req, res) => {
  const project = await prisma.project.create({
    data: req.body
  });
  res.json(project);
});

app.listen(3001, () => console.log("Server running"));
