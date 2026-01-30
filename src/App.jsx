import { useCallback, useState,useEffect,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [number,setNumber]=useState(false)
  const [character,setCharacter]=useState(false)
  const [Password,setPassword]=useState("")
  //useRef hook
  const passwordRef=useRef(null)
  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number) str +="123456789"
    if(character) str +="!@#$%^&_-?|~:"
    for (let i = 0; i <=length; i++) {
      let char=Math.floor(Math.random()*str.length+1)
      pass +=str.charAt(char)
    }
    setPassword(pass)
  },[length,number,character,setPassword])

  const copypasswordtoclipborad=useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,20);
    window.navigator.clipboard.writeText(Password)
  },[Password])

  useEffect(()=>{passwordGenerator()}, [length,number,character, passwordGenerator])



  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-600 
    bg-gray-800'>
    <h1 className='text-white text-center my-3'>Password Generator</h1>
    <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
      <input 
        type="text"
        value={Password}
        className='outline-none w-full py-1 px-3'
        placeholder='password'
        readOnly
        ref={passwordRef}
        />
        <button onClick={copypasswordtoclipborad}  className='outline-none bg-blue-700
        text-white px-3 py-0.5 shrink-0 '>copy</button>
      
      </div>
      <div className='flex text-sm gap-x-2 '>
        <div className='flex items-center gap-x-1'>
          <input 
          type="range"
          min={8}
          max={100}
          className='cursor-pointer'
          onChange={(e)=>{setlength(e.target.value)}}  
            />
            <label> length:{length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox" 
          defaultChecked={number}
          id='numberInput'
          onChange={()=>{setNumber((prev)=>!prev);}}
          />
          <label htmlFor="inputNumber">Number</label>
        </div>

            <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox" 
          defaultChecked={character}
          id='numberInput'
          onChange={()=>{setCharacter((prev)=>!prev);}}
          />
          <label htmlFor="inputNumber">Character</label>
        </div>
      </div>
      </div>
  )
}

export default App
