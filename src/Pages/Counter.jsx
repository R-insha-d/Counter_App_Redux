import React, { isValidElement } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset,incrementByAmount } from '../Redux/Slices/counterSlice'

function Counter() {
  const count=useSelector(state=>state.counterReducer.count)
  console.log(count)
  const dispatch = useDispatch()

  const [amount,setAmount] = React.useState(0)
  console.log(amount)
  return (
    <>
    <div className='w-100 d-flex justify-content-center align-items-center' style={{minHeight:"100vh",backgroundColor:"black"}}>
        <div className='w-50 text-white text-center p-5' style={{border:"3px solid white",borderRadius:"10px",boxShadow:"0px 0px 20px 0px white"}}>
            <h1 className='text-center'>Counter</h1>
            <h1 className='text-center my-4'>{count}</h1>
            <div className='d-flex flex-wrap justify-content-between my-3'>
                <button className='btn btn-outline-success mt-2' onClick={()=>{dispatch(increment())}}>+ Increment</button>
                <button className='btn btn-outline-info mt-2' onClick={()=>{dispatch(reset())}}>Reset</button>
                <button className='btn btn-outline-danger mt-2' onClick={()=>{dispatch(decrement())}}>- Decrement</button>
            </div>
            <div className='w-100 d-flex gap-3 mt-5'>
              <input type="number" className='w-100 rounded' placeholder='Enter Your Amount' onChange={(e)=>{setAmount(e.target.value)}} />
              <button className='btn btn-outline-primary'onClick={()=>{dispatch(incrementByAmount(amount))}} >Add</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default Counter
