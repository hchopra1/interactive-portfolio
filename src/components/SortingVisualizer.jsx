import {useState} from 'react'

function SortingVisualizer() {
    
    const [numbers, setNumbers] = useState([40, 15, 70, 25, 55])
    
    function sortNumbers() {
        setNumbers([15, 25, 40, 55, 70])
    }
    return (
        <section>
            <h1>Sorting Visualizer</h1>

            <button onClick={sortNumbers}>
                Sort
            </button>
            
            <div className="bars">
                {numbers.map((number, index) => (
                    <div key={index} style={{ height: `${number}px` }} className="bar"> 
                        <p>{number}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default SortingVisualizer