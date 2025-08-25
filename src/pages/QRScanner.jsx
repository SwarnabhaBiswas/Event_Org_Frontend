import { useState } from "react";
import BarcodeScanner from "react-qr-barcode-scanner";

export default function QRScanner() {
  const [message, setMessage] = useState("");
  const [scanning, setScanning] = useState(true);
  const token = localStorage.getItem("token");

  const handleScan = async (result) => {
    if (!result || !scanning) return;

    setScanning(false); // stop scanning after first successful scan
    const ticketId = result.text;

    try {
      const res = await fetch("/api/tickets/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ticketId }),
      });

      const resultData = await res.json();
      if (res.ok) {
        const confirmRes = await fetch(`/api/tickets/confirm/${ticketId}`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        const confirmData = await confirmRes.json();
        setMessage(confirmData.message);
      } else {
        setMessage(resultData.message);
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-xl font-bold">Scan QR Code</h1>

      {scanning ? (
        <div className="w-80 h-80">
          <BarcodeScanner
            width={320}
            height={320}
            onUpdate={(err, result) => {
              if (result) handleScan(result);
              if (err && err.name !== "NotFoundException") {
                console.error(err);
              }
            }}
          />
        </div>
      ) : (
        <button
          onClick={() => {
            setMessage("");
            setScanning(true);
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
        >
          Scan Again
        </button>
      )}

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
