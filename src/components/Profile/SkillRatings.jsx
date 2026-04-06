import React from 'react';

const SkillRatings = () => {
  const skills = [
    { name: 'Smash Power', value: 87 },
    { name: 'Footwork', value: 72 },
    { name: 'Drop Shots', value: 79 },
    { name: 'Net Play', value: 68 },
    { name: 'Serve Accuracy', value: 83 },
    { name: 'Stamina', value: 75 }
  ];

  return (
    <div className="profile-section-card">
      <div className="ps-title">Skill Ratings</div>
      <div className="skill-progress">
        {skills.map(skill => (
          <div key={skill.name} className="skill-row">
            <label>
              {skill.name} <span>{skill.value}/100</span>
            </label>
            <div className="prog-bar">
              <div className="prog-fill" style={{ width: `${skill.value}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillRatings;