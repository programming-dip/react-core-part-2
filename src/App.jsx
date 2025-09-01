
import './App.css'
import Counter  from './counter';
import Batsman from './batsman';

function App() {

  function handleClick() {
    alert("clicked 1")
  }

  const handleClick3 = ()=>alert("Clicked 3");

  const handleAdd5 = (num)=>{
    const newNum = num+5;
    alert(`Add 5 result: ${newNum}`);
  }
  
  return (
    <>
      <h3>Vite + React</h3>

      <Batsman></Batsman>

      <Counter></Counter>


      {/* Event handler */}

      {/*1: normal function */}
      <button onClick = {handleClick}>Click me 1</button>

      {/*2: Inline function */}
      <button onClick={function handleClick2(){
        alert("Clicked 2");
      }}>Click me 2</button>

      {/* 3: Arrow function */}
      <button onClick={handleClick3}>Click me 3</button>

      {/*4: inline arrow function */}
      <button onClick={()=>alert("Clicked 4")}>Click me 4</button>

      {/*5: Parameter Pass */}
      <button onClick={()=>handleAdd5(4)}>Add 5</button>
    </>
  )
}

export default App
