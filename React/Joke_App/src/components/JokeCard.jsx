function JokeCard({ setup, punchline, loading, error, getJoke }) {
  return (
    <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8 text-center">

      <div className="text-6xl mb-6">
        😂
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        Your Daily Dose of Laughter!
      </h2>

      {/* Joke Setup */}
      <p className="text-lg font-semibold text-gray-700 mb-4">
        {setup}
      </p>

      {/* Punchline */}
      <p className="text-lg text-blue-600 font-medium mb-6">
        {punchline}
      </p>

      {/* Error Message */}
      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      <div className="border-t pt-6">

        <button
          onClick={getJoke}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? "Loading..." : "Get Another Joke 😂"}
        </button>

      </div>

    </div>
  );
}

export default JokeCard;