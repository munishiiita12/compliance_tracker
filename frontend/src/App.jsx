import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { getClients } from './api';
import ClientList from './components/ClientList';
import TaskList from './components/TaskList';
import { LayoutDashboard } from 'lucide-react';

function App() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const res = await getClients();
      setClients(res.data);
      if (res.data.length > 0) {
        setSelectedClient(res.data[0]);
      }
    } catch (error) {
      toast.error('Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Toaster position="top-right" />
      
      {/* Sidebar */}
      <div className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="p-4 border-b bg-indigo-600 text-white flex items-center space-x-2">
          <LayoutDashboard size={24} />
          <h1 className="text-xl font-bold">LedgersCFO</h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-gray-500">Loading clients...</div>
          ) : (
             <ClientList 
              clients={clients} 
              selectedClient={selectedClient} 
              onSelectClient={setSelectedClient} 
            />
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {selectedClient ? (
          <TaskList client={selectedClient} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            {loading ? 'Loading...' : 'Select a client to view tasks'}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
