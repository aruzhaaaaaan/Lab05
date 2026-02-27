import React from 'react';
import { User } from './types';

interface UserCardProps {
  user: User;
  isActive?: boolean;
  children: React.ReactNode;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  isActive = true,
  children,
}) => {
  return (
    <div
      style={{
        border: '2px solid #007bff',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '20px',
        backgroundColor: isActive ? '#f8f9fa' : '#e9ecef',
        opacity: isActive ? 1 : 0.7,
      }}
    >
      <h2 style={{ marginTop: 0, color: '#333' }}>{user.name}</h2>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Age:</strong> {user.age}
      </p>
      <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd' }}>
        <p>
          <strong>Status:</strong>{' '}
          <span
            style={{
              color: isActive ? 'green' : 'red',
              fontWeight: 'bold',
            }}
          >
            {isActive ? 'Active' : 'Inactive'}
          </span>
        </p>
        <div style={{ color: '#555' }}>{children}</div>
      </div>
    </div>
  );
};
