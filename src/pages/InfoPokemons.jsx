import { LayoutDashboard } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { PageContext } from "../context/PageContext";

const InfoPokemons = () => {
    const {
        pokemonSeleccionado,
        setPokemonSeleccionado,
    } = useContext(PageContext);

    const [pokemon, setPokemon] = useState();

    const leerInfoPokemon = async () => {
        const respuesta = await fetch(pokemonSeleccionado.url);
        const info = await respuesta.json();
        setPokemon(info);
    };

    useEffect(() => {
        leerInfoPokemon();
    }, []);

    const pokemonTypeColors = {
        normal: "bg-stone-400",
        fire: "bg-orange-500",
        water: "bg-blue-500",
        electric: "bg-yellow-400",
        grass: "bg-green-500",
        ice: "bg-cyan-300",
        fighting: "bg-red-700",
        poison: "bg-purple-600",
        ground: "bg-amber-600",
        flying: "bg-indigo-400",
        psychic: "bg-pink-500",
        bug: "bg-lime-500",
        rock: "bg-yellow-700",
        ghost: "bg-violet-700",
        dragon: "bg-indigo-700",
        dark: "bg-zinc-700",
        steel: "bg-slate-400",
        fairy: "bg-pink-300",
        stellar: "bg-teal-400",
        unknown: "bg-gray-500",
    };

    return (
        <div className="p-4 flex justify-between">
            <button
                className="text-red-900 border rounded border-red-900 px-2 py-1 flex gap-1 h-fit"
                onClick={() => setPokemonSeleccionado(null)}
            >
                <LayoutDashboard />
                Regresar
            </button>

            <section>
                {pokemon && (
                    <>
                        <h1 className="text-4xl font-bold capitalize text-center">
                            {pokemonSeleccionado.name}
                        </h1>

                        <div className="text-xl font-bold text-slate-600 flex gap-1">
                            <span>#{pokemon.id}</span>

                            <div
                                className={`rounded-[100%] p-4 flex justify-center items-center ${pokemonTypeColors[pokemon.types[0].type.name]}`}
                            >
                                <img
                                    className="w-[150px] h-[150px]"
                                    src={
                                        pokemon.sprites.other.dream_world.front_default
                                    }
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-3">
                            {pokemon.stats.map((stat, i) => (
                                <div key={i} className="w-[200px]">
                                    <div className="flex justify-between">
                                        <p className="text-sm text-slate-600 capitalize">
                                            {stat.stat.name}
                                        </p>

                                        <span>{stat.base_stat}</span>
                                    </div>

                                    <div className="w-full bg-gray-200 rounded-xl h-4">
                                        <div
                                            className={`h-full rounded-xl ${pokemonTypeColors[pokemon.types[0].type.name]}`}
                                            style={{
                                                width: `${(stat.base_stat / 200) * 100}%`,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </section>

            <section className="pe-7">
                <p>Tipos:</p>

                <ul className="flex gap-2">
                    {pokemon &&
                        pokemon.types.map((tipo, i) => (
                            <li
                                key={i}
                                className={`rounded px-2 py-1 text-white ${pokemonTypeColors[tipo.type.name]} text-sm w-fit`}
                            >
                                {tipo.type.name}
                            </li>
                        ))}
                </ul>

                <p className="mt-4">Peso:</p>
                <p>{pokemon && pokemon.weight / 10} kg</p>
            </section>
        </div>
    );
};

export default InfoPokemons;