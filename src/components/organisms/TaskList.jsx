// Componente Organism: TaskList
import TaskItem from '../molecules/TaskItem';
import { useState } from 'react';

export default function TaskList({ tasks, onToggle, onDelete }) {
  const [reverse, setReverse] = useState(false);

  const handleToggleOrder = () => setReverse((prev) => !prev);
  const displayTasks = reverse ? [...tasks].slice().reverse() : tasks;

  return (
    <div>
      <button
        onClick={handleToggleOrder}
        className="toggle-order-btn"
      >
        {reverse ? 'Ver en orden normal' : 'Ver en orden inverso'}
      </button>
      {displayTasks.length === 0 ? (
        <div className="empty-tasks-msg">
          ¡No hay tareas en la lista!
        </div>
      ) : (
        <ul>
          {displayTasks.map((task, idx) => (
            <TaskItem
              key={idx}
              text={task.text}
              completed={task.completed}
              onToggle={() => onToggle(reverse ? tasks.length - 1 - idx : idx)}
              onDelete={() => onDelete(reverse ? tasks.length - 1 - idx : idx)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
