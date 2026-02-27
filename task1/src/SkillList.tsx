import React from 'react';
import { Skill, SkillLevel } from './types';

interface SkillListProps {
  skills: Skill[];
}

const getSkillColor = (level: SkillLevel): string => {
  switch (level) {
    case 'Beginner':
      return '#ffc107';
    case 'Intermediate':
      return '#17a2b8';
    case 'Expert':
      return '#28a745';
    default:
      return '#6c757d';
  }
};

export const SkillList: React.FC<SkillListProps> = ({ skills }) => {
  if (skills.length === 0) {
    return <p style={{ color: '#999' }}>No skills listed</p>;
  }

  return (
    <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
      {skills.map((skill) => (
        <li
          key={skill.id}
          style={{
            padding: '10px 15px',
            marginBottom: '10px',
            backgroundColor: '#f0f0f0',
            borderLeft: `4px solid ${getSkillColor(skill.level)}`,
            borderRadius: '4px',
          }}
        >
          <span style={{ fontWeight: 'bold' }}>{skill.name}</span>
          <span
            style={{
              marginLeft: '10px',
              padding: '4px 8px',
              backgroundColor: getSkillColor(skill.level),
              color: 'white',
              borderRadius: '4px',
              fontSize: '0.85em',
              fontWeight: 'bold',
            }}
          >
            {skill.level}
          </span>
        </li>
      ))}
    </ul>
  );
};
