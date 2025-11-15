import { useState, useEffect } from 'react';
import { supabase, Task } from './lib/supabase';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching tasks:', error);
    } else {
      setTasks(data || []);
    }
  };

  const addTask = async () => {
    if (!newTitle.trim()) return;

    const { error } = await supabase
      .from('tasks')
      .insert([{ title: newTitle, description: newDescription }]);

    if (error) {
      console.error('Error adding task:', error);
    } else {
      setNewTitle('');
      setNewDescription('');
      fetchTasks();
    }
  };

  const updateTask = async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .update({ description: editDescription, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating task:', error);
    } else {
      setEditingId(null);
      setEditDescription('');
      fetchTasks();
    }
  };

  const deleteTask = async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting task:', error);
    } else {
      fetchTasks();
    }
  };

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditDescription(task.description);
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-slate-900 mb-4">
          Supabase x React js
        </h1>

        <div className="mb-8">
          <div className="flex gap-3 items-start">
            <input
              type="text"
              placeholder="Title Here"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="px-3 py-2 border border-gray-400 rounded focus:outline-none"
            />
            <textarea
              placeholder="Description Here"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="px-3 py-2 border border-gray-400 rounded focus:outline-none resize-none"
              rows={2}
            />
            <button
              onClick={addTask}
              className="px-6 py-2 bg-white text-black font-bold border border-black rounded hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Add Task
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {tasks.map((task) => (
            <div key={task.id}>
              <ul className="list-disc pl-6 mb-2">
                <li className="text-xl font-bold text-black">{task.title}</li>
              </ul>

              <p className="text-slate-700 mb-4">{task.description}</p>

              {editingId === task.id ? (
                <div className="mb-4">
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Edit description"
                    className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none resize-none mb-2"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateTask(task.id)}
                      className="px-4 py-1 bg-white text-black border border-black rounded hover:bg-gray-100 transition-colors font-semibold"
                    >
                      Update Task
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditDescription('');
                      }}
                      className="px-4 py-1 bg-white text-black border border-black rounded hover:bg-gray-100 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => startEditing(task)}
                    className="px-4 py-1 bg-white text-black border border-black rounded hover:bg-gray-100 transition-colors font-semibold"
                  >
                    Update Task
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-4 py-1 bg-white text-black border border-black rounded hover:bg-gray-100 transition-colors font-semibold"
                  >
                    Delete Task
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {tasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">No tasks yet. Add your first task above!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
