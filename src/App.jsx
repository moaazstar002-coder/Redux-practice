import Counter from './components/Counter'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Redux Practice App</h1>
        <p>Learn Redux Toolkit with simple examples</p>
      </header>
      
      <main className="app-main">
        <Counter />
        <TodoList />
      </main>

      <footer className="app-footer">
        <p>Built with React + Vite + Redux Toolkit</p>
      </footer>
    </div>
  )
}

export default App
