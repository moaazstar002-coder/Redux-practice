import {useSelector,useDispatch} from 'react-redux'
import {increment,decrement,incrementByAmount,reset} from '../store/slices/counterSlice'
import {useState} from 'react'
function Counter() {  
 const counter=useSelector((state)=>state.counter.value)
 const dispatch=useDispatch()
 const [amount,setAmount]=useState(0)
 
  return (
    <div className="counter-container">
      <h2>🔢 Counter Example</h2>
      <div className="counter-display">
        <h1>{counter}</h1>
      </div>
      
      <div className="counter-buttons">
        <button className="btn btn-danger" onClick={()=>dispatch(decrement())}>
          - Decrement
        </button>
        <button  className="btn btn-success"onClick={()=>dispatch(increment())}>
          + Increment
        </button>
      </div>

      <div className="counter-advanced">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="amount-input"
        />
        <button 
          onClick={() => dispatch(incrementByAmount(amount))} 
          className="btn btn-primary"
        >
          Add Amount
        </button>
        <button className="btn btn-secondary" onClick={()=>dispatch(reset())}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
