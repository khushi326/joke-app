import axios from "axios";
import { useState } from "react";

const App = () => {
  const [joke, setJoke] = useState({});

  async function getJoke() {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any");
    setJoke(response.data);
  }

  return (
    <div>
      <h1>Welcome to my Joke App</h1>
      <button onClick={getJoke}>Get joke</button>
      <div>
        {joke.type=== "single" ?( <h2>{joke.joke}</h2> 
     ):( 
     <div>
       <h2 className="twopart">{joke.setup}</h2>
       <h2 className="twopart">{joke.delivery}</h2>
    </div>
    )}
    </div>
  </div>
);
}

export default App;
