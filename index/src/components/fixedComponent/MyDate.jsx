import { useEffect, useState } from "react";

function CurrentDate({ className = "" }) {
  const [now, setNow] = useState(() => new Date());


  /*aggiorno la data ogni minuto in modo che si aggiorna in tempo reale allo scadere della mezzanotte */
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date()); 
    }, 60000);

    return () => clearInterval(timer); /* interrompo il timer allo smontarsi dell elemento per evitare accavallamenti */
  }, []);

  const localDate = now.toLocaleDateString("it-IT", {
    month: "long",
    year: "numeric",
  });
  const monthYear = localDate.charAt(0).toUpperCase() + localDate.slice(1);

  const fullDateRaw = now.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const fullDate = fullDateRaw.charAt(0).toUpperCase() + fullDateRaw.slice(1);

  return (
    <div className={`lh-sm ${className}`.trim()}>
      <div className="fs-4 fw-bold">{monthYear}</div>
      <div className="small text-secondary">{fullDate}</div>
    </div>
  );
}

export default CurrentDate;