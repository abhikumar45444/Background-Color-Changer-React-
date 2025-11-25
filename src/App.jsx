import {useState} from 'react'
import ColorButton from './components/button'

function App() {
  const [color, setColor] = useState("olive");

  const buttonBgColors = {
    "red":"Red", "green":"Green" , "blue": "Blue", "olive": "Olive", "gray": "Gray", "yellow": "Yellow", "pink": "Pink", "purple": "Purple", "lavender": "Lavender", "white": "White", "black": "Black"
  }

  return (
    <>
      <div className="w-full h-screen" style={{backgroundColor: color}}>
        <div className="flex justify-center text-3xl bg-amber-50 fixed flex-wrap bottom-14 inset-x-64 px-2 rounded-2xl gap-4">
          <ColorButton color={buttonBgColors.red} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.green} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.blue} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.olive} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.gray} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.yellow} setColor={setColor} textColor="Black" />
          <ColorButton color={buttonBgColors.pink} setColor={setColor} textColor="Black" />
          <ColorButton color={buttonBgColors.purple} setColor={setColor} textColor="white" />
          <ColorButton color={buttonBgColors.lavender} setColor={setColor} textColor="Black" />
          <ColorButton color={buttonBgColors.white} setColor={setColor} textColor="Black" />
          <ColorButton color={buttonBgColors.black} setColor={setColor} textColor="white" />
        </div>
      </div>
    </>
  )
}

export default App
