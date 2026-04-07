import React from 'react'
import Main from './Components/Main/Main'
import ContextProvider from './Context/Context'

const App = () => {
  return (
    <ContextProvider>
      <Main />
    </ContextProvider>
  )
}

export default App