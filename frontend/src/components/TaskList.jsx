import React, { useState, useEffect } from 'react';
import { getTasks, updateTask } from '../api';
import TaskForm from './TaskForm';
import { format } from 'date-fns';
import { CheckCircle2, Circle, AlertCircle, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

function TaskList({ client }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');

  useEffect(() => {
    if (client) {
      fetchTasks();
    }
  }, [client]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks(client._id);
      setTasks(res.data);
    } catch (error) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskStatus = async (task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      const res = await updateTask(task._id, { status: newStatus });
      setTasks(tasks.map(t => t._id === task._id ? res.data : t));
      toast.success(`Task marked as ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const isOverdue = (task) => {
    if (task.status === 'Completed') return false;
    const dueDate = new Date(task.due_date);
    dueDate.setHours(0,0,0,0);
    const today = new Date();
    today.setHours(0,0,0,0);
    return dueDate < today;
  };

  const categories = ['All', ...new Set(tasks.map(t => t.category))];

  const filteredTasks = tasks.filter(t => {
    if (filterStatus !== 'All' && t.status !== filterStatus) return false;
    if (filterCategory !== 'All' && t.category !== filterCategory) return false;
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-white px-8 py-6 border-b flex justify-between items-center shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{client.company_name} - Tasks</h2>
          <p className="text-sm text-gray-500 mt-1">Manage compliance tasks for this client.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Task</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 px-8 py-4 border-b flex space-x-4">
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        
        <select 
          value={filterCategory} 
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
          ))}
        </select>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
        {loading ? (
          <div className="text-gray-500 text-center py-8">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-500">
             No tasks found matching your criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map(task => {
              const overdue = isOverdue(task);
              return (
                <div 
                  key={task._id} 
                  className={`bg-white rounded-xl shadow-sm border p-5 flex items-start space-x-4 transition-all hover:shadow-md
                    ${overdue ? 'border-red-200 bg-red-50' : 'border-gray-200'}
                  `}
                >
                  <button 
                    onClick={() => toggleTaskStatus(task)}
                    className={`mt-1 flex-shrink-0 transition-colors ${task.status === 'Completed' ? 'text-green-500' : 'text-gray-400 hover:text-indigo-500'}`}
                  >
                    {task.status === 'Completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className={`text-lg font-semibold ${task.status === 'Completed' ? 'text-gray-500 line-through' : 'text-gray-900'} ${overdue && task.status === 'Pending' ? 'text-red-700' : ''}`}>
                        {task.title}
                      </h3>
                      {overdue && (
                        <span className="inline-flex items-center space-x-1 text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded-full">
                          <AlertCircle size={14} />
                          <span>Overdue</span>
                        </span>
                      )}
                    </div>
                    {task.description && (
                      <p className="text-gray-600 text-sm mt-1">{task.description}</p>
                    )}
                    <div className="flex items-center space-x-4 mt-3 text-xs font-medium text-gray-500">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-md">{task.category}</span>
                      <span>Priority: <span className={`
                        ${task.priority === 'High' ? 'text-red-600' : task.priority === 'Medium' ? 'text-yellow-600' : 'text-blue-600'}
                      `}>{task.priority}</span></span>
                      <span className={`${overdue ? 'text-red-600 font-bold' : ''}`}>Due: {format(new Date(task.due_date), 'MMM d, yyyy')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm 
          client={client} 
          onClose={() => setShowForm(false)} 
          onTaskAdded={(newTask) => {
            setTasks([...tasks, newTask]);
            setShowForm(false);
          }} 
        />
      )}
    </div>
  );
}

export default TaskList;
