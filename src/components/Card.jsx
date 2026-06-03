import { useContext, useEffect } from "react";
import { RingLoader } from "react-spinners";
import { useState } from "react";
import { PageContext } from "../context/PageContext";

const Card = ({url, nombre, noPokemon, pokemon}) => {
    const [imagen,setImagen] = useState();
    const [datosPokemon, setDatosPokemon] = useState(null);
    const {setPokemonSeleccionado} = useContext(PageContext);
    
     const obtenerImagen = async ()=>{
        try {
            const resultado = await fetch(url);
            const datosPokemon = await resultado.json();
            setDatosPokemon(datosPokemon);
            setImagen(
            datosPokemon.sprites.other.dream_world.front_default ||
            datosPokemon.sprites.front_default
            );
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(()=>{
        obtenerImagen()
    },[url])
   
    return (
        <li
        onClick={() => {
            if (datosPokemon) {
                setPokemonSeleccionado({
                    ...datosPokemon,
                    url: url
                });
            }
        }}
        className="transition duration-600 hover:scale-110 h-[180px] mb-10">
                {imagen? (<img className="w-[150px] h-[150px] mb-[-40px]" src={imagen}/>):
                    <RingLoader className='m-auto' color="#cd00c9ee"/>
                }
            <div className="bg-red-700 text-white p-2 pt-10 shadow-xl rounded-lg">
                <p className="text-yellow-300 font-bold text-xl"># {noPokemon}</p>
                <h2 className="text-xl capitalize text-center">{nombre}</h2>
            </div>
        </li>
    )
}
export default Card