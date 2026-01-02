import React from 'react'
import State from '../hooks/state'

import User from '../User'
import Form from '../hooks/form'

const Home = () => {
  return (
    <div>
    <h1>App</h1>
    <Form/>
    <State/>
    
    <User name="Dinesh Kumar" age={20}/>
    </div>
  )
}

export default Home