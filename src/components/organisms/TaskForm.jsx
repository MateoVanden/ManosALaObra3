// Componente Organism: TaskForm
import Input from '../atoms/Input';
import Button from '../atoms/Button';

export default function TaskForm({ value, onChange, onAdd }) {
  return (
    <div className="task-form">
      <Input type='text' placeholder='Escribe una nueva tarea' value={value} onChange={onChange} />
      <Button onClick={onAdd}>ADD</Button>
    </div>
  );
}
