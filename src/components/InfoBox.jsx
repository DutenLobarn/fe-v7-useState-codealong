import { useState } from "react";

function InfoBox() {
  const [open, setOpen] = useState(false);

  function toggle() {
    setOpen(!open);
  }

  return (
    <>
      <h2>Show / Hide</h2>
      <button onClick={toggle}>{open ? "Stäng" : "Visa"}</button>

      {open && (
        <p>Här är lite dold information som bara syns när open är true</p>
      )}
      {/* {open ? (
        <p>Här är lite dold information som bara syns när open är true</p>
      ) : (
        ""
      )} */}
    </>
  );
}

export default InfoBox;
