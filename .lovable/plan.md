

## Birthday Surprise with QR Code Access

The birthday surprise page is already built with the tap-to-reveal gift box, confetti, photo gallery, and video sections. This plan adds a way to share it via a QR code.

### What will be added

1. **QR Code Generator Page** (`/qr`) -- A simple page that displays a QR code linking to the birthday surprise. You can screenshot or print this QR code and share it with the birthday person.

2. **QR Code Generation** -- Use an open QR code API (e.g., `https://api.qrserver.com/v1/create-qr-code/`) to generate the QR code image pointing to your published app URL. No extra dependencies needed.

3. **Share Options** -- The QR page will include:
   - The QR code image (scannable)
   - A copyable direct link
   - A short instruction: "Scan this QR code or tap the link to open your birthday surprise!"

### Technical Details

- Create `src/pages/QRCode.tsx` -- a page that renders the QR code and a copy-link button
- Add a `/qr` route in `src/App.tsx`
- Use the published URL (or current window location) as the QR target
- No new dependencies required -- the QR code is generated via a free external API

