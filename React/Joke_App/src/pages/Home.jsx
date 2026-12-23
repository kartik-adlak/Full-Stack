import { useState } from "react";

import JokeCard from "../components/JokeCard";

function Home() {

  // Joke data store karne ke liye
  const [setup, setSetup] = useState(
    "Click the button to get a funny joke!"
  );

  const [punchline, setPunchline] = useState("");

  // Loading state
  const [loading, setLoading] = useState(false);

  // Error state
  const [error, setError] = useState("");

  // API se joke lana
  async function getJoke() {

    try {
      setLoading(true);
      setError("");

      setSetup("Loading your joke...");
      setPunchline("");

      const res = await fetch(
        "https://v2.jokeapi.dev/joke/Any?type=twopart"
      );

      if (!res.ok) {
        throw new Error("API response failed");
      }

      const data = await res.json();

      if (data.error) {
        throw new Error("Joke load nahi hua");
      }

      setSetup(data.setup);
      setPunchline(data.delivery);

    } catch (err) {

      setSetup("Oops! Something went wrong.");

      setPunchline("");

      setError("Please try again!");

      console.log(err);

    } finally {

      setLoading(false);

    }
  }

  return (
    <main className="flex justify-center items-center min-h-[80vh] px-4 py-10">

      <JokeCard
        setup={setup}
        punchline={punchline}
        loading={loading}
        error={error}
        getJoke={getJoke}
      />

    </main>
  );
}

export default Home;