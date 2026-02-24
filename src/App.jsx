import './App.css'
import Badge from './components/Badge'

function App() {
    return (
        <div className="app">
            <h1>This is my first React assignment.</h1>

            <Badge label="Course:" value="React"/>
            <Badge label="Week:" value="One"/>
            <Badge label="Topic:" value="Props, Components, Composition & Reuse"/>
            <Badge label="Status:" value="Completed✔"/>
        </div>
    )
}

export default App;
