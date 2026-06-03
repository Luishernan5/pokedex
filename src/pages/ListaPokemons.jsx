import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { ScanSearch, FilePlus } from 'lucide-react';

const   ListaPokemons = ({agregarPokemon}) =>{
    const URL = "https://pokeapi.co/api/v2/pokemon/";
  
    const [pokemons, setPokemons] = useState([]);
    const [next, setNext] = useState(null);
    const [search, setSearch] = useState("");


    const obtenerPokemons = async (url) => {
        try {
            const resultado = await fetch(url);
            const datosPokemons = await resultado.json();
            setPokemons((prevPokemons) => [...prevPokemons, ...datosPokemons.results]);
            setNext(datosPokemons.next);
        } catch (error) {
            console.error(error);
        }
    }
    //.trim
    
    const filtrarPokemons = pokemons.filter((pokemon) => 
        pokemon.name.toLowerCase().includes(search.toLowerCase().trim()));
    

    useEffect(() => {
        obtenerPokemons(URL);
    },[]);

 
  return (
    <section>
        <div className="flex justify-center mb-10">
            <form
                className="flex border-2 border-red-900 px-2"
                onSubmit={(e) => e.preventDefault()}
            >
                <input
                    type="text"
                    placeholder="Buscar un pokemon..."
                    className="outline-none px-2"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <ScanSearch className="text-red-900" />
            </form>
        </div>
        <ul className='flex flex-wrap w-full justify-center gap-2'>
            {
                filtrarPokemons.length > 0 ?
                    filtrarPokemons.map((pokemon) => (
                        <Card
                            key={pokemon.url}
                            url={pokemon.url}
                            nombre={pokemon.name}
                            noPokemon={pokemon.url.split('/')[6]}
                            pokemon = {pokemon}
                        />
                    ))
                    : (
                        <li className="w-full text-center text-gray-700">
                            {search ? 'No se encontraron pokemons con ese nombre.' : 'Cargando pokemons...'}
                        </li>
                    )
            }
        </ul>
        <div className="flex w-full justify-center my-10">
            {
                next && !search &&
                <button onClick={() => obtenerPokemons(next)}
                    className="flex gap-1 bg-red-900 text-white px-2 py-1 rounded shadow cursor-pointer">
                    <FilePlus /> Mostrar más
                </button>
            }
        </div>
    </section>
  )
}

export default ListaPokemons