import React, { useState } from "react";
import Hirashmut from "./hirashnut";

export default function Gim() {
  const [user, setUser] = useState({
    name: "",
    mail: ""
  });

  const [ismanuy, setIsmanuy] = useState(false);
  const [israshum, setIsrashum] = useState(false);

  let name=" "
  let mail=" "
  // עדכון שם
  const saveName = (e) => {
    name=e.target.value

    setUser({ ...user, name: name });
    console.log(name)
  };

  // עדכון אימייל
  const saveMail = (e) => {
    mail=e.target.value 
    setUser({ ...user, mail: mail});
  };
  const adduser=(user)=>
  {
    setIsrashum(true);
   
  }

  return (
    <>
      <h1>
        Ayala Dance
        <br />
        Feel the Move · Live the Beat
      </h1>
      <p>
        דנס – תנועה בקצב שלך. מקום לגלות חוזק, חן ושמחת חיים דרך ריקוד.
      </p>

      <h3>אני רוצה להרשם!</h3>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px'}}>
        <p>שם:</p>
        <input type="text" value={user.name} onChange={saveName} />
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
        <p>אמייל:</p>
        <input type="text" value={user.mail} onChange={saveMail} />
      </div>
      <button onClick={adduser}>נרשמתי!</button>


      {israshum && (
  <>
  <Hirashmut user={user} setIsmanuy={setIsmanuy} />
  </>
)}

   
    </>
  );
}
