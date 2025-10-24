import { useState } from 'react';
import Button from './Button';
import Card from './Card';
import useLocalStorage from '../hooks/useLocalStorage';

export default function TaskManager() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <Card title="Task Manager">
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border px-3 py-2 rounded w-full"
          placeholder="Enter a task"
        />
        <Button label="Add" onClick={addTask} />
      </div>

      <div className="flex gap-2 mb-4">
        <Button label="All" variant="secondary" onClick={() => setFilter('all')} />
        <Button label="Active" variant="secondary" onClick={() => setFilter('active')} />
        <Button label="Completed" variant="secondary" onClick={() => setFilter('completed')} />
      </div>

      <ul className="space-y-2">
        {filteredTasks.map(task => (
          <li key={task.id} className="flex justify-between items-center bg-white p-2 rounded shadow">
            <span
              className={`flex-grow cursor-pointer ${task.completed ? 'line-through text-gray-500' : ''}`}
              onClick={() => toggleTask(task.id)}
            >
              {task.text}
            </span>
            <Button label="Delete" variant="danger" onClick={() => deleteTask(task.id)} />
          </li>
        ))}
      </ul>
    </Card>
  );
}