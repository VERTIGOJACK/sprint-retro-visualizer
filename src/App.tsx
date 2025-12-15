
import { useState } from 'react'
import './App.css'
import JsonDropArea from './components/JsonDropArea'
import SummaryChart from './components/SummaryChart'

const App = ()=> {

  const [json,setJson] = useState({})

  return (
    <>
    <JsonDropArea onLoad={(data)=>setJson(data)}></JsonDropArea>
    <h1>Retrospective Summary</h1>
    <SummaryChart json={json}></SummaryChart>
    </>
  )
}

export default App
