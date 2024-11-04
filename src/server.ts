import express from 'express';
import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';


const app = express();
app.use(express.json());

interface Task {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: Date;
}

let tasks: Task[] = [
  { id: uuidv4(), title: 'Learn TypeScript', isCompleted: false, createdAt: new Date(),description:"description typescript" },
  { id: uuidv4(), title: 'Set up API with Render', isCompleted: true, createdAt: new Date(), description:"documentation render" }
];

const findTaskById = (taskId: string): { id: string; title: string; isCompleted: boolean } | undefined => {
  return tasks.find(task => task.id === taskId);
};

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

app.post('/tasks/create', (req: Request, res: Response) => {
  const newTask: Task = {
    id: uuidv4(),
    ...req.body,
    isCompleted : false,
    createdAt: new Date()
  };
  tasks.push(newTask);
  res.status(200).json(newTask);
});

app.get('/tasks', (req: Request, res: Response) => {
   res.json(tasks);
});

 app.put('/tasks/:id', (req: Request, res: Response) => {
    const taskId = req.params.id;
    const foundTask = findTaskById(taskId);
  
    if (foundTask) {
      tasks = tasks.map(task => (task.id === taskId ? { ...task, ...req.body } : task));
      res.json(tasks.find(task => task.id === taskId));
    } else {
      res.status(404).json({ error: 'Task not found' });
    }
  });

app.delete('/tasks/:id', (req: Request, res: Response) => {
  const taskId = req.params.id;
  const foundTaskIndex = tasks.findIndex(task => task.id === taskId);

  if (foundTaskIndex !== -1) {
    tasks.splice(foundTaskIndex, 1);
    res.status(204).send(); // No content to return
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    pingServer(); // Démarrer le ping
  });
