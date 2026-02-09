import { useState } from "react";

function Username() {
  const [name, setName] = useState("");

  const tooShort = name.length > 0 && name.length < 3;

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <section>
      <h2>Username</h2>

      <label>
        Skriv ett namn:
        <input
          value={name}
          onChange={handleChange}
          placeholder="Skriv in ditt användarnamn"
        />
      </label>

      {tooShort && <p>Namnet är för kort!</p>}

      <p>Just nu är namnet: {name || "(tomt)"}</p>
    </section>
  );
}

export default Username;
