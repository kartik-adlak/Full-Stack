import { useEffect, useState } from "react";

function App() {

  const [setup, setSetup] = useState("Joke Setup");
  const [delivery, setDelivery] = useState("Joke Delivery");

  const [isLoading, setIsLoading] = useState(false);

  const fetchJokes = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?type=twopart"
      );

      const data = await response.json();

      setSetup(data.setup);
      setDelivery(data.delivery);

    } catch (error) {
      console.log("Error in fetching jokes");
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  return (
    <>
      <h1>Joke App</h1>

      <p>{setup}</p>
      <p>{delivery}</p>

      <button onClick={fetchJokes}>
        {isLoading ? "Loading..." : "Refresh"}
      </button>
    </>
  );
}

export default App;