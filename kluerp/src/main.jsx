import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import First from './components/First.jsx'
import Hoook from './components/Hoook.jsx'
import Inline from './components/Inline.jsx'
import Calc from './components/Calc.jsx'
import Parent from './components/Parent.jsx'
import Boot from './components/Boot.jsx'
import Logoin from './components/Logoin.jsx'
import Counter from './components/Counter.jsx'
import Todo from './components/Todo.jsx'
import { BrowserRouter } from 'react-router-dom'
import Master from './components/Master.jsx'
import Shopping from './components/Shopping.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Shopping />
    </BrowserRouter>
  </StrictMode>
)
