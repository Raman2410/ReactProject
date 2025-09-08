import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import './index.css';

function App() {

  const [length,setLength] = useState(0);
  const [password,setPassword] = useState('');
  const [numberAllow,setNumberAllow] = useState(false);
  const [charAllow,setCharAllow] = useState(false);
  

  const generatePassword = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberAllow){
      str += "0123456789";
    }else if(charAllow){
      str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    }

   for (let i = 1; i <= length; i++) {
    let char = Math.floor(Math.random()*str.length+1);
    
    pass += str.charAt(char);
   }

    setPassword(pass);


  },[length,numberAllow,charAllow,setPassword]);
  useEffect(()=>{
    generatePassword();
  },[length,numberAllow,charAllow,generatePassword]
  )

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  },[password])
    const passwordRef = useRef(null);
  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-700 '>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div  className=' flex shadow rounded-lg overflow-hidden'>

          <input type="text" 
          value={password}
           className='outline-none w-full py-1 px-3 text-green-900 mb-1 bg-white '
          placeholder="Password"
          readOnly
          ref={passwordRef} />
           <button onClick={copyPasswordToClipboard} className='ml-1 mb-1 bg-green-300 rounded-xl p-2 hover:bg-green-500 focus:outline-violet-500 active:bg-violet-100  '>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className=' flex items-center gap-x-1'>
            <input
             type="range"
              className=' cursor-pointer'
              min={5}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)} />
              <label className='text-white'>length:{length}</label>
          </div>
          <div className=' flex items-center gap-x-1'>
            <input
             type="checkbox"
              className=' cursor-pointer'
              defaultChecked={numberAllow}
              id="NumberInput"
              onChange={()=>{
                setNumberAllow((prev)=> !prev);
              }}/>
             <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className=' flex items-center gap-x-1'>
            <input
             type="checkbox"
              className=' cursor-pointer'
              defaultChecked={charAllow}
              id="characterInput"
              onChange={()=>{
                setCharAllow((prev)=> !prev);
              }}
            />
            <label htmlFor="characterInput">characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
