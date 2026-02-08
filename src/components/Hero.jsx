import { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const finalName = "Clarence Selwyn Dela Cruz";
  const finalSubtitle = "Frontend Developer | Graphic Designer";
  const [displayName, setDisplayName] = useState("");
  const [displaySubtitle, setDisplaySubtitle] = useState(" ");
  const [isTypingName, setIsTypingName] = useState(true);
  const [isScrambling, setIsScrambling] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);

  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  useEffect(() => {
    let charIndex = 0;
    let timeoutId;

    // Type out the name first
    const typeName = () => {
      if (charIndex <= finalName.length) {
        setDisplayName(finalName.substring(0, charIndex));
        charIndex++;
        timeoutId = setTimeout(typeName, 100);
      } else {
        setIsTypingName(false);
        setIsScrambling(true);
        // Start subtitle scramble after name is done
        setTimeout(() => {
          setSubtitleVisible(true);
          scrambleSubtitle();
        }, 300);
      }
    };

    typeName();

    return () => clearTimeout(timeoutId);
  }, []);

  const scrambleSubtitle = () => {
    let frame = 0;
    let timeoutId;

    const scrambleText = () => {
      if (frame < finalSubtitle.length * 3) {
        const scrambled = finalSubtitle
          .split("")
          .map((char, index) => {
            if (char === " " || char === "|") return char;
            
            if (index < frame / 3) {
              return finalSubtitle[index];
            }
            
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("");
        
        setDisplaySubtitle(scrambled);
        frame++;
        timeoutId = setTimeout(scrambleText, 30);
      } else {
        setDisplaySubtitle(finalSubtitle);
        setIsScrambling(false);
      }
    };

    scrambleText();
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">{displayName}<span className="name-cursor">|</span></span>
          </h1>
          <h2 className={`hero-subtitle ${isScrambling ? 'scrambling' : ''} ${subtitleVisible ? 'visible' : ''}`}>{displaySubtitle}</h2>
          <p className="hero-description">
            Passionate about visual communication and creative design. Completed my OJT at
            Valenzuela City Library, creating impactful designs for community engagement.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => document.getElementById('works').scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
