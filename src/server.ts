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
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
