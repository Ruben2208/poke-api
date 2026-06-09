import { useEffect, useState } from 'react';
import Lista from './components/Pokemon';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [pokemonFiltrados, setPokemonFiltrados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    const cargarPokemon = async () => {
      try {
        const respuesta = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=20'
        );

        const data = await respuesta.json();

        const detallesPokemon = await Promise.all(
          data.results.map(async (poke) => {
            const resDetalle = await fetch(poke.url);
            return await resDetalle.json();
          })
        );

        setPokemon(detallesPokemon);
        setPokemonFiltrados(detallesPokemon);
      } catch (err) {
        setError('Error al cargar los Pokémon');
        console.error(err);
      } finally {
        setCargando(false);
      }
    };

    cargarPokemon();
  }, []);

  const buscar = () => {
    if (busqueda.trim() === '') {
      setPokemonFiltrados(pokemon);
      return;
    }

    const resultado = pokemon.filter(
      (poke) =>
        poke.name.toLowerCase().includes(busqueda.toLowerCase()) ||
        poke.id.toString() === busqueda
    );

    if (resultado.length > 0) {
      setPokemonFiltrados(resultado);
    } else {
      alert('Pokémon no encontrado');
      setPokemonFiltrados([]);
    }
  };

  if (cargando) return <h1>Cargando Pokémon...</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <div className="app">
      <div className="buscar">
        <input
          type="text"
          placeholder="Nombre o ID del Pokémon"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyUp={(e) => {
            if (e.key === 'Enter') {
              buscar();
            }
          }}
        />

        <button onClick={buscar}>
          Buscar
        </button>
      </div>

      <Lista pokemon={pokemonFiltrados} />
    </div>
  );
}

export default App;