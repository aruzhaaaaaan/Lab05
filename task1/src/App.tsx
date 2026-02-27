import React from 'react';
import { UserCard } from './UserCard';
import { SkillList } from './SkillList';
import { User, Skill } from './types';

const App: React.FC = () => {
  const user1: User = {
    name: 'Alice Johnson',
    email: 'alice@mail.com',
    age: 25,
  };

  const user2: User = {
    name: 'Bob Smith',
    email: 'bob@mail.com',
    age: 30,
  };

  const aliceSkills: Skill[] = [
    { id: 1, name: 'React', level: 'Expert' },
    { id: 2, name: 'TypeScript', level: 'Intermediate' },
    { id: 3, name: 'CSS', level: 'Beginner' },
  ];

  const bobSkills: Skill[] = [
    { id: 4, name: 'Node.js', level: 'Expert' },
    { id: 5, name: 'MongoDB', level: 'Expert' },
    { id: 6, name: 'Python', level: 'Intermediate' },
    { id: 7, name: 'GraphQL', level: 'Beginner' },
  ];

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '40px 20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center', color: '#333' }}>User Profile - Lab 5.1</h1>

      <UserCard user={user1} isActive={true}>
        <div>
          <h3 style={{ marginTop: 0 }}>Skills:</h3>
          <SkillList skills={aliceSkills} />
        </div>
      </UserCard>

      <UserCard user={user2} isActive={true}>
        <div>
          <h3 style={{ marginTop: 0 }}>Skills:</h3>
          <SkillList skills={bobSkills} />
        </div>
      </UserCard>

      <UserCard user={{ name: 'Carol White', email: 'carol@mail.com', age: 28 }} isActive={false}>
        <p>Currently on vacation</p>
      </UserCard>
    </div>
  );
};

export default App;
