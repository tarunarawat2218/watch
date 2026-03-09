import { useState, useEffect } from 'react'



function App() {
  const [time , setTime] = useState(new Date());
  const hours = time.getHours() %12  || 12;
  const minutes = time.getMinutes().toString().padStart(2,"0");
  const seconds = time.getSeconds().toString().padStart(2,"0");
  const amPm = time.getHours() >= 12 ? "PM":"AM";

const currentTime = `${hours}:${minutes}:${seconds} ${amPm}`;

useEffect(() =>{
  setInterval(()=>{
    setTime(new Date());
  }, 1000);
})
  return (
    <>
      <div className='digital-clock'>
    <h1>{currentTime}</h1>
        </div>
    </>
  )
}

export default App
