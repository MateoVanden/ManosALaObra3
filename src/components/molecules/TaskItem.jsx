// Componente Molecule: TaskItem
import Checkbox from '../atoms/Checkbox';
import Button from '../atoms/Button';

export default function TaskItem({ text, completed, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <Checkbox checked={completed} onChange={onToggle} />
        <span>{completed ? <s>{text}</s> : text}</span>
      </label>
      <Button onClick={onDelete}>🗑️</Button>
    </li>
  );
}
