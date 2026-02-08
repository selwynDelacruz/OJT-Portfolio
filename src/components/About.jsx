import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <img src="images/profile.png" alt="Profile Photo" className="profile-photo" />
          </div>
          <div className="about-text">
            <h3>Skills Summary</h3>
            <p>
              I am an IT student with a passion for creative design and visual communication.
              During my internship at Valenzuela City Library, I developed strong skills in
              graphic design, layout composition, and creating engaging visual content for
              community programs and library initiatives.
            </p>
            
            <h4>Key Competencies:</h4>
            <ul className="skills-list-about">
              <li><strong>Communication:</strong> Collaborated effectively with library staff and understood client requirements</li>
              <li><strong>Problem-Solving:</strong> Adapted designs based on feedback and project constraints</li>
              <li><strong>Creativity:</strong> Developed original concepts for various promotional materials</li>
              <li><strong>Time Management:</strong> Met deadlines for multiple concurrent projects</li>
              <li><strong>Technical Proficiency:</strong> Skilled in design software and digital media creation</li>
            </ul>
            
            <div className="about-info">
              <div className="info-item">
                <strong>Course:</strong> Information Technology
              </div>
              <div className="info-item">
                <strong>Email:</strong> your.email@example.com
              </div>
              <div className="info-item">
                <strong>Resume/CV:</strong> <a href="#" className="cv-link">Download PDF</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
