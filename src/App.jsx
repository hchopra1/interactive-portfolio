import { useState } from 'react'

function App() {
  const [showProjects, setShowProjects] = useState(false)
  
  return (
    <div> 
      <h1>My Interactive Portfolio </h1>
      <p>I'm building this website with React.</p>
      <button onClick={() => setShowProjects(!showProjects)}> 
        Show/Hide Projects
      </button>
      {showProjects && <p>My projects will go here!</p>}
      <button onClick={() => alert('Projects coming soon!')}>
        View my Projects
        </button>
    </div>
  )
}

export default App