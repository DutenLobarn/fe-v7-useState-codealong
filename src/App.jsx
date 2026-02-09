import "./App.css";
import Favorites from "./components/Favorites";
import InfoBox from "./components/InfoBox";
import LikeButton from "./components/LikeButton";
import Username from "./components/Username";

function App() {
  return (
    <>
      <h1>useState Code Along</h1>
      <LikeButton />
      <br></br>
      <InfoBox />
      <br></br>
      <br></br>
      <Username />
      <br></br>
      <br></br>
      <Favorites />
    </>
  );
}

export default App;
