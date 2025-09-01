import ClassComponent  from './components/ClassComponent';
import FunctionComponent from './components/FunctionComponent';
import './App.css';

function App() {
  return (
    <div className="App">
<p>class component:</p>
      <ClassComponent />
    <p>function component:</p>
    <FunctionComponent />
    
    </div>
  );
}

export default App;
