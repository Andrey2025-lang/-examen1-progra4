import {Link} from '@tanstack/react-router';

export default function Navbar() {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            padding: '1rem',
            backgroundColor: 'white',
        }}>
            <Link to="/" style ={{
                padding: '10px 30px',
                backgroundColor: 'blue',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
            }}>Inicio</Link>
            <Link to="/Repuestos" style ={{
                padding: '10px 30px',
                backgroundColor: 'blue',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
                fontweight: 'bold',
            }}>Repuestos</Link>
            </nav>
    );
    }
