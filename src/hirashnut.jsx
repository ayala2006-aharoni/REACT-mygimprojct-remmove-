import React, { useState } from "react";

export default function Hirashmut({ user, setIsmanuy }) {
  // סטייט ל־checkbox
  const [isSubscribed, setIsSubscribed] = useState(false);

  // טיפול בלחיצה על checkbox
  const handleSubscriptionChange = (e) => {
    setIsSubscribed(e.target.checked);
  };

  return (
    <>
      <h2>שלום {user.name}!</h2>

      <div style={{ marginBottom: "20px" }}>
        <label>
          <input
            type="checkbox"
            checked={isSubscribed}
            onChange={handleSubscriptionChange}
          />
          האם ברצונך לקבל פרסומות מאיתנו?
        </label>
      </div>

      {/* הודעה מותנית */}
      {isSubscribed && (
        <p style={{ color: "green" }}>
          נרשמת בהצלחה לקבלת דיוורים
        </p>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setIsmanuy(true)}>מנוי שנתי</button>
        <button onClick={() => setIsmanuy(true)}>מנוי חצי שנתי</button>
        <button onClick={() => setIsmanuy(true)}>כרטיסיה 10 ביקורים</button>
      </div>
    </>
  );
}
