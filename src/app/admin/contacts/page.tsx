'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ContactsManagement() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    setLoading(true);
    const res = await fetch('/api/contact');
    const data = await res.json();
    setContacts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Messages</h1>
      <div className="grid gap-4">
        {contacts.map(c => (
          <div key={c.id} className={`p-4 rounded-lg border ${!c.read ? 'bg-white border-burgundy' : 'bg-gray-50 border-gray-200'}`}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold">{c.name} {c.company && `(${c.company})`}</h3>
                <p className="text-sm text-gray-600">{c.email}</p>
              </div>
              <span className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="mt-2 text-gray-800 whitespace-pre-wrap">{c.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
