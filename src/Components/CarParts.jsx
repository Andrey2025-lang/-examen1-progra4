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
    
   const restantes = repuestosFiltrados.length - visibles;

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

    //Estos son los manejso de estados
    {!loading && !error && repuestosFiltrados.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#888', fontSize: '1.2rem' }}>
            <p>No se encontraron repuestos con ese nombre</p>



        </div>
    )}

    <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
    }}>
    {repuestosVisibles.map((repuesto, index) => (
        <div key={index} style={{
            backgroundColor: '#1a1a2e',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}>

        {repuesto.image && (
            <img
                src={repuesto.image}
                alt={repuesto.name}
                style={{ width: '100%', height: '160px', objectFit: 'cover' }}
            />
        )}

            <div style={{ padding: '15px' }}>

                <p style={{ color: '#888', fontSize: '11px', margin: '0 0 4px' }}>
                    {repuesto.category}
                </p>


                <h3 style={{ margin: '0 0 8px', color: 'white' }}>
                    {repuesto.name}
                </h3>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ color: '#888', fontSize: '13px', margin: 0 }}>
                        {repuesto.supplier}
                    </p>
                    <span style={{
                        backgroundColor: '#6c4fc4',
                        color: 'white',
                        padding: '2px 10px',
                        borderRadius: '20px',
                        fontSize: '12px'
                    }}>
                        #{repuesto.vehicleId}
                    </span>
                </div>
            </div>
        </div>
    ))}
</div>

    {!loading && !error && restantes > 0 && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button
                onClick={() => setVisibles(visibles + 10)}
                style={{
                    backgroundColor: '#6c4fc4',
                    color: 'white',
                    border: 'none',
                    padding: '12px 30px',
                    borderRadius: '25px',
                    fontSize: '1rem',
                    cursor: 'pointer'
                }}
            >
                Ver mas ({restantes} restantes)
            </button>
        </div>
    )}


</div>
)
}
