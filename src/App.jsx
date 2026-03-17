import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./App.css"

const App = () => {

  let [data, setData] = useState([])

  let fetchApi = async () => {
    try {

      let response = await axios.get("https://api.github.com/users")
      console.log(response)

      setData(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchApi()
  }, [])

  return (

      <div className='card'>

      {data.map((item) => (
        <div className='one'>
        <div key={item.id}>
              <img src={item.avatar_url} width="100" alt="avatar" />
          <h1>{item.login}</h1>
      
        </div>
        </div>

      ))}

    </div>
   
  )
}

export default App