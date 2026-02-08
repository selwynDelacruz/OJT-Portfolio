import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Skills.css';

const Skills = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.2 });

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['JavaScript', 'TypeScript', 'PHP', 'C#', 'HTML', 'CSS']
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['ReactJS', 'Ionic-Angular', 'Laravel', 'Bootstrap', 'Vite']
    },

    {
      title: 'Design & Multimedia',
      skills: ['Photoshop', 'Illustrator', 'Canva', 'After Effects', 'Premiere Pro', 'Blender', 'UI/UX Design', 'Graphic Design']
    },
    {
      title: 'Design Tools',
      skills: ['Figma', 'Adobe XD']
    },
    {
      title: 'Development Tools',
      skills: ['GitHub', 'Postman', 'UNITY', 'JIRA', 'Trello', 'ClickUp']
    },
    {
      title: 'Other Skills',
      skills: ['System Design', 'System Planning', 'Photo Editing', 'Vector Graphics', 'Print Design', 'Digital Publishing']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-in' : ''}`}>Skills & Technologies</h2>
        <div ref={gridRef} className={`skills-grid ${gridVisible ? 'animate-in' : ''}`}>
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
