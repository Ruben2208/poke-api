function Lista({ pokemon }) {
  return (
    <>
    <div className="header">
  <h1 className="pokemon-title">Pokémon</h1>
  <h2 className="pokedex-title">⚡ Pokedex ⚡</h2>
</div>

      <div className="pokedex">
        {pokemon.map((poke) => (
          <div className="card" key={poke.id}>
            <span className="id">
              #{String(poke.id).padStart(3, '0')}
            </span>

            <span className="dot"></span>

            <div className="img-container">
              <img
                src={
                  poke.sprites.other['official-artwork']
                    .front_default
                }
                alt={poke.name}
              />
            </div>

            <h3>
              {poke.name.charAt(0).toUpperCase() +
                poke.name.slice(1)}
            </h3>

            <div className="stats">
              <div>
                <span>Weight</span>
                <strong>{poke.weight / 10} kg</strong>
              </div>

              <div>
                <span>Height</span>
                <strong>{poke.height / 10} m</strong>
              </div>
            </div>

            <p className="tipo">
              Type:
              <strong>
                {' '}
                {poke.types
                  .map((t) => t.type.name)
                  .join('/')}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Lista;