import { Text, Spacer } from '@nextui-org/react'
import { AvatarHero } from './components/avatar/AvatarHero';
import { AvatarNext } from './components/avatar/AvatarNext';
import { ButtonHero } from './components/buttons/ButtonHero';
import { ButtonNext } from './components/buttons/ButtonNext';
import { CardNext } from './components/cards/CardNext';
import { CardHero } from './components/cards/CardHero';
import { ModalHero } from './components/modals/ModalHero';
import { ModalNext } from './components/modals/ModalNext';
import { SelectHero } from './components/selects/SelectHero';
import { SelectNext } from './components/selects/SelectNext';
import { InputHero } from './components/inputs/InputHero';
import { InputNext } from './components/inputs/InputNext';


function App() {

  return (
    <div className=" p-4 bg-blue-50 py-[50px]">


      <Text>Avatar HeroUI</Text>
      <AvatarHero />
      <Text>Avatar NextUI</Text>
      <AvatarNext />

      <Spacer y={1}/>
      <Text>Select HeroUI</Text>
      <SelectHero />
      <Spacer y={1}/>
      <Text>Select NextUI</Text>
      <SelectNext />

      <Spacer y={1}/>
      <Text>Button HeroUI</Text>
      <ButtonHero />
      <Spacer y={1}/>
      <Text>Button NextUI</Text>
      <ButtonNext />

      <Spacer y={1}/>
      <Text>Card HeroUI</Text>
      <CardHero />
      <Spacer y={1}/>
      <Text>Card NextUI</Text>
      <CardNext />

      <Spacer y={1}/>
      <Text>Input HeroUI</Text>
      <InputHero />
      <Spacer y={1}/>
      <Text>Input NextUI</Text>
      <InputNext />

      <Spacer y={1}/>
      <Text>Modal HeroUI</Text>
      <ModalHero />
      <Spacer y={1}/>
      <Text>Modal NextUI</Text>
      <ModalNext />

      

    </div>
  )
}

export default App
