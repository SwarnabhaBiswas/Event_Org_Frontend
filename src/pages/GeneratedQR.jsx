import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

export default function GeneratedQR() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const token = localStorage.getItem("token");
  const qrRef = useRef();

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/tickets/item/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTicket(data);
    })();
  }, [id, token]);

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `${ticket.name}_ticket_qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!ticket) return <p>Loading...</p>;

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">{ticket.name}'s Ticket</h1>
      <div ref={qrRef}>
        <QRCodeCanvas value={ticket._id} size={100} />
      </div>
      <p>
        {ticket.email} | {ticket.phone}
      </p>
      <button
        onClick={downloadQR}
        className="bg-green text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Download QR
      </button>
    </div>
  );
}
