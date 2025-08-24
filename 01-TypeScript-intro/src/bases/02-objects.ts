export const pokemonIds = [1, 20 ,30, 34 ,66]

//interface
export interface Pokemon {
    id: number;
    name: string;
    age: number; //opcional
}

//objectos literales
export const bulbasaur: Pokemon = {
    id: 1,
    name: 'Bulbasaur',
    age: 2
}

export const charmander: Pokemon = {
    id: 4,
    name: 'Charmander',
    age: 1
}

//arreglo
export const pokemons: Pokemon[] = [];

pokemons.push(bulbasaur, charmander);
