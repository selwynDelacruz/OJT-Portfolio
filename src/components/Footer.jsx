import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {currentYear} Clarence Selwyn Dela Cruz. All rights reserved.</p>

      </div>
    </footer>
  );
};

export default Footer;
