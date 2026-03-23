import React from 'react';
import { Building2 } from 'lucide-react';

function ClientList({ clients, selectedClient, onSelectClient }) {
  if (clients.length === 0) {
    return <div className="p-4 text-sm text-gray-500">No clients found.</div>;
  }

  return (
    <ul className="divide-y divide-gray-100">
      {clients.map(client => (
        <li 
          key={client._id}
          className={`p-4 cursor-pointer hover:bg-indigo-50 transition-colors flex items-center space-x-3 ${selectedClient?._id === client._id ? 'bg-indigo-50 border-r-4 border-indigo-600' : ''}`}
          onClick={() => onSelectClient(client)}
        >
          <div className={`p-2 rounded-lg ${selectedClient?._id === client._id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
             <Building2 size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{client.company_name}</p>
            <p className="text-xs text-gray-500">{client.entity_type || 'Unknown Entity'} &bull; {client.country || 'N/A'}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ClientList;
