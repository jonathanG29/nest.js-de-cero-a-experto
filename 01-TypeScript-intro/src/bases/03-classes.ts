import axios from 'axios';
import type { PokeapiResponse } from '../interfaces/pokeapi-response.interface';

export class Pokemon {

    // public id: number;
    // public name: string;

    // constructor(id: number, name: string) {
    //     this.id = id;
    //     this.name = name;
    //     console.log('constructor llamado')
    // }

    get imageUrl(): string{
        return `https://pokemon.com/${this.id}`;
    }


    //forma mas corta e igual
    constructor(
        public readonly id: number,
        public name: string,
        // public imageUrl: string
    ){}

    scream(){
        console.log(`${this.name}!!!`);
    }

    speak(){
        console.log(`${this.name}, ${this.name}`);
    }

    async getMoves(){
        // return 10;
        // const resp = await axios.get('https://pokeapi.co/api/v2/pokemon/4');
        // forma corta desestructuracion
        const { data } = await axios.get<PokeapiResponse>('https://pokeapi.co/api/v2/pokemon/4');
        console.log(data.moves);

        return data.moves;
    }


}

export const charmander = new Pokemon(4, 'Charmander');

// console.log(charmander);
// charmander.scream();
// charmander.speak();

// charmander.id = 10;
// charmander.name = 'mew';

// console.log(charmander.getMoves());
charmander.getMoves();