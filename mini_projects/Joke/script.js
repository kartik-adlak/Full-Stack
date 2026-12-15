
// async function getJoke() {
//   const setup = document.getElementById("setup");
//   const punchline = document.getElementById("punchline");
//   const btn = document.getElementById("btn");

//   try {
//     setup.innerText = "Loading...";
//     punchline.innerText = "";
//     btn.disabled = true;

//     const res = await fetch(
//       "https://official-joke-api.appspot.com/jokes/random"
//     );

//     if (!res.ok) {
//       throw new Error("API response failed");
//     }

//     const data = await res.json();

//     setup.innerText = data.setup;
//     punchline.innerText = data.punchline;

//   } catch (error) {
//     console.error("Error:", error);

//     setup.innerText = "Oops! Joke load nahi hua.";
//     punchline.innerText = "Please try again!";

//   } finally {
//     btn.disabled = false;
//   }
// }
