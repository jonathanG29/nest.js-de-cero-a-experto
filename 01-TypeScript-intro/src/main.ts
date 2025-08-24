// import { charmander } from './bases/03-classes'
import './style.css'
// import { pokemons } from './bases/02-objects.ts'
// import { name, age } from './bases/01-type.ts'
import { charmander } from './bases/04-injection'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>    
    <h1>hello ${charmander.name} ${charmander.id} ${charmander.imageUrl}</h1>
    <h1>Vite + TypeScript</h1>
  </div>
`

