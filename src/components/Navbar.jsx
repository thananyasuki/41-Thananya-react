import { Link } from 'react-router-dom';

function Navbar() {
  const linkStyle = {
    margin: '0 20px',
    textDecoration: 'none',
    color: '#000000',
    fontWeight: 'bold',
  };

  const navStyle = {
    padding: '20px 20px',
    borderBottom: '2px solid #000000',
    backgroundImage: 'linear-gradient(to right, #fcb0c0, #feb47b)',
    display: 'flex',
  justifyContent: 'flex-end',
  };

  

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>
        Home
      </Link>
      <Link to="/owner" style={linkStyle}>
        Owner
      </Link>
    </nav>
  );
}

export default Navbar;