import React, { useState } from 'react';
import { User } from './types';

export const SearchApp: React.FC = () => {
  const INITIAL_DATA: User[] = [
    { name: 'Alice Johnson', email: 'alice@mail.com', age: 25 },
    { name: 'Bob Smith', email: 'bob@mail.com', age: 30 },
    { name: 'Carol White', email: 'carol@mail.com', age: 28 },
    { name: 'David Brown', email: 'david@mail.com', age: 35 },
    { name: 'Emma Davis', email: 'emma@mail.com', age: 27 },
    { name: 'Frank Miller', email: 'frank@mail.com', age: 32 },
  ];

  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const term = event.target.value;
    setSearchTerm(term);
    setFilteredUsers(
      users.filter((u) =>
        u.name.toLowerCase().includes(term.toLowerCase())
      )
    );
  };

  const handleClear = (event: React.MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    setSearchTerm('');
    setFilteredUsers(users);
  };

  return (
    <div
      style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '40px 20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center', color: '#333' }}>User Search - Lab 5.2</h1>

      <div
        style={{
          marginBottom: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
        }}
      >
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="search-input" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Search by Name:
          </label>
          <input
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Enter user name..."
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '1em',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <button
          onClick={handleClear}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1em',
            fontWeight: 'bold',
          }}
        >
          Clear Search
        </button>
      </div>

      <div
        style={{
          padding: '20px',
          backgroundColor: '#e7f3ff',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <p style={{ margin: 0, color: '#004085' }}>
          <strong>Total Users:</strong> {users.length} | <strong>Found:</strong> {filteredUsers.length}
        </p>
      </div>

      <div>
        {filteredUsers.length === 0 ? (
          <div
            style={{
              padding: '30px',
              textAlign: 'center',
              backgroundColor: '#fff3cd',
              borderRadius: '8px',
              border: '1px solid #ffc107',
            }}
          >
            <p style={{ color: '#856404', fontSize: '1.1em', margin: 0 }}>
              No results found for "{searchTerm}"
            </p>
          </div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {filteredUsers.map((user, index) => (
              <li
                key={index}
                style={{
                  padding: '15px',
                  marginBottom: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                }}
              >
                <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{user.name}</h3>
                <p style={{ margin: '5px 0', color: '#666' }}>
                  <strong>Email:</strong> {user.email}
                </p>
                <p style={{ margin: '5px 0', color: '#666' }}>
                  <strong>Age:</strong> {user.age} years old
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
