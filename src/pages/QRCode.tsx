import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const QRCodePage = () => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const surpriseUrl = window.location.origin + "/";
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(surpriseUrl)}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(surpriseUrl);
    setCopied(true);
    toast({ title: "Link copied!", description: "Share it with the birthday person 🎉" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-50 to-yellow-100 p-4" style={{ background: "linear-gradient(135deg, hsl(var(--background)), hsl(var(--muted)))" }}>
      <Card className="max-w-md w-full text-center shadow-xl border-none bg-white/80 backdrop-blur">
        <CardContent className="pt-8 pb-8 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 text-primary">
            <QrCode className="w-6 h-6" />
            <h1 className="text-2xl font-bold">Share the Surprise!</h1>
          </div>

          <p className="text-muted-foreground text-sm">
            Scan this QR code or tap the link to open the birthday surprise!
          </p>

          <img
            src={qrApiUrl}
            alt="QR Code to birthday surprise"
            className="w-[250px] h-[250px] rounded-lg shadow-md"
          />

          <div className="w-full flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
            <span className="text-sm truncate flex-1 text-left text-foreground">{surpriseUrl}</span>
            <Button variant="ghost" size="icon" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Screenshot or print this page to share it! 🎂
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default QRCodePage;
