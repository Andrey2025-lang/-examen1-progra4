import { useState, useEffect } from 'react'

export default function CarParts() {

    const [repuestos, setRepuestos] = useState([]);

    const [visibles, setVisibles] = useState(10);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const [busqueda, setBusqueda] = useState('');

    useEffect(() => {
        const fetchRepuestos = async () => {
            try { 
                setLoading(true);
                setError('');
                const response = await fetch(import.meta.env.VITE_API_URL, {
                    headers: {
                        'X-Access-Key': import.meta.env.VITE_JSONBIN_ACCESS_KEY,
                    },
                });

                if (!response.ok) {
                    throw new Error('Error al cargar los repuestos');
                }
                const data = await response.json();
                console.log(data.record)
                setRepuestos(data.record.articles);
            } catch (error) {
                setError('Error al cargar los repuestos');
                console.error(error);
            }
            setLoading(false);
        };

        fetchRepuestos();
    } , []);

const repuestosFiltrados = repuestos.filter((repuesto) =>
    (repuesto.name || '').toLowerCase().includes(busqueda.toLowerCase())
);

    const repuestosVisibles = repuestosFiltrados.slice(0, visibles);
    
   // const restantes = repuestosFiltrados.length - visibles;

    return (
  <div style={{ 
    maxWidth: '900px',
    margin: '0 auto',
    padding: '20px'
      }}>
    <div style={{
    textAlign: 'center',
    marginBottom: '20px'
    }}>
    <p style={{ 
        color: '#888',
        fontSize: '12px'
        }}>CATALOGO</p>
    <h2 style={{ 
    fontSize: '2rem', 
    margin: '5px 0'
    }}>Repuestos</h2>

    {!loading && !error && (
    <p style={{
    color: '#888' }}>
    Mostrando {repuestosVisibles.length} de {repuestosFiltrados.length} articulos
    </p>
    )}
    </div>

    {!loading && !error && (
    <input
    type="text"
    placeholder="Buscar por nombre o código..."
    value={busqueda}
    onChange={(e) => {
        setBusqueda(e.target.value)
        setVisibles(10)
    }}
        style={{
            width: '100%',
            padding: '10px',
            marginBottom: '20px',
            borderRadius: '8px',
            border: '1px solid #444',
            backgroundColor: '#1a1a2e',
            color: 'white',
            fontSize: '1rem',
            boxSizing: 'border-box'
        }}
    />
)}

    {loading && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
            <p>Cargando repuestos</p>
        </div>
    )}

    {error && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>
            <p>{error}</p>
        </div>
    )}


</div>
)
}
