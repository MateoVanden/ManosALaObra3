// Componente Page: HomePage
import { useState } from 'react';
import MainTemplate from '../templates/MainTemplate';
import TaskForm from '../organisms/TaskForm';
import TaskList from '../organisms/TaskList';

export default function HomePage() {
  const [tasks, setTasks] = useState([
    { text: 'TASK N', completed: false },
    { text: 'TASK N-1', completed: false },
    { text: 'Completed Task N-2', completed: true },
    { text: 'TASK K', completed: false },
    { text: 'TASK 2', completed: false },
    { text: 'Completed Task 1', completed: true }
  ]);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, { text: input, completed: false }]);
      setInput('');
    }
  };

  const handleToggle = idx => {
    setTasks(tasks =>
      tasks.map((task, i) =>
        i === idx ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = idx => {
    setTasks(tasks => tasks.filter((_, i) => i !== idx));
  };

  return (
    <MainTemplate>
      <h1>LISTA DE TAREAS DE VANDEN</h1>
      <TaskForm value={input} onChange={e => setInput(e.target.value)} onAdd={handleAdd} />
      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </MainTemplate>
  );
}
