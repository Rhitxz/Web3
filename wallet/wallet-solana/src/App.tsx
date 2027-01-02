import { useState } from 'react'
import { generateMnemonic } from 'bip39'
import './App.css'
function App() {
  const[mnemoic,setmnemoic]=useState("")


  return <div>
    <div>
      <button onClick={async function(){
        const mn = await generateMnemonic();
        setmnemoic(mn)
      }}>create seed phrase</button>
    </div>
      <input type="text" value={mnemoic}></input>
  </div>

  
}

export default App
