import React, { useEffect, useState } from 'react'
import Card from './components/Card'; 

function App() {
  const [data, setData]=useState([])

  const getCountries=async()=>{ 
    const res=await fetch('https://countries.dev/countries')
    const data=await res.json()
    console.log(data);
    setData(data)
    
  }
  useEffect(()=>{
    getCountries()
  },[])
  return (
    <div className="countries-grid">
      {data && data.map((country) => (
        <Card 
          key={country.cca3 || country.name?.common} 
          country={country} 
        />
      ))}
    </div>
  );
}

export default App;




// import React, { useEffect, useState } from 'react'
// import Card from './components/Card'

// const App = () => {
//   const [data, setData]=useState([])

//   const getCountries=async()=>{ 
//     const res=await fetch('https://countries.dev/countries')
//     const data=await res.json()
//     console.log(data);
//     setData(data)
    

//   }
//   useEffect(()=>{
//     getCountries()
//   },[])
//   return (
//     <div className='d-flex justify-content-between flex-wrap '>
//       {data.map((country)=>{
//         return <Card {...country}/>
//       })}
//     </div>
//   )
// }

// export default App