const overlay = document.getElementById('pokemonOverlay')
const overlayDetails = document.getElementById('overlayDetails')
const closeBtn = overlay ? overlay.querySelector('.close-btn') : null


function mostrarDetalhePokemon(pokemon) {
    
  overlayDetails.innerHTML = `
    <img src="${pokemon.sprites.other.dream_world.front_default}" alt="${pokemon.name}" style="width:120px; height:120px;" />
    <h2>#${pokemon.id} - ${pokemon.name}</h2>
    <p><strong>Tipo(s):</strong> ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    <p><strong>Altura:</strong> ${(pokemon.height / 10).toFixed(1)} m</p>
    <p><strong>Peso:</strong> ${(pokemon.weight / 10).toFixed(1)} kg</p>
    <p><strong>Habilidades:</strong> ${pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
  `;

  overlay.classList.remove('hidden');
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
  });
}

function showPokemonDetailsFromEvent(number) {
  pokeApi.getPokemonByNumber(number)
    .then(mostrarDetalhePokemon)
    .catch((error) => {
      console.error(error)
    })
}
