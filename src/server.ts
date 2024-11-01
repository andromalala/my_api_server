import express from 'express';
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';


const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn TypeScript', completed: false },
  { id: 2, title: 'Set up API with Render', completed: true }
];

app.post('/tasks', (req: Request, res: Response) => {
    const newTask = { id: Date.now(), ...req.body };
    tasks.push(newTask);
    res.status(201).json(newTask);
  });


app.get('/tasks', (req: Request, res: Response) => {
   res.json(tasks);
});

// Garder le serveur actif en pingant périodiquement
const pingServer = () => {
    const serverUrl = `https://my-api-server-zco6.onrender.com/tasks`; // Mettez ici l'URL complète du serveur Render
    
    setInterval(async () => {
      try {
        await fetch(serverUrl);
        console.log('Server pinged to stay awake');
      } catch (error) {
        console.error('Ping failed:', error);
      }
    }, 3 * 60 * 1000); // Ping toutes les 5 minutes
  };

app.put('/tasks/:id', (req: Request, res: Response) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex(task => task.id === taskId);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...req.body };
    res.json(tasks[index]);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.delete('/tasks/:id', (req: Request, res: Response) => {
  const taskId = parseInt(req.params.id);
  tasks = tasks.filter(task => task.id !== taskId);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    pingServer(); // Démarrer le ping
  });
