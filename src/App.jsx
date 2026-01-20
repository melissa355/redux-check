import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Redux ToDo App</h1>
        <p>Manage your tasks efficiently</p>
      </header>
      <main>
        <AddTask />
        <ListTask />
      </main>
    </div>
  )
}

export default App
