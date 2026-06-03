import React from 'react'
import Header from './components/Header'
import ListaPokemons from './pages/ListaPokemons'
import { useState } from 'react'
import { PageContext } from './context/PageContext'
import InfoPokemons from './pages/InfoPokemons';

const   App = () =>{
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null);

  return (
    <>
      <Header/>
      <PageContext.Provider value={{
        pokemonSeleccionado, 
        setPokemonSeleccionado
      }}>

      {pokemonSeleccionado?
      <InfoPokemons/>:
      <ListaPokemons/>
      }

      </PageContext.Provider>
    </>
  );  
};

export default App;