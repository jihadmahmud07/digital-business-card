
// Digital Business Card QR Code

const profileURL = "https://jihadmahmud07.github.io/digital-business-card/";

const qrContainer = document.getElementById("qrcode");

if (qrContainer) {
  new QRCode(qrContainer, {
    text: profileURL,
    width: 180,
    height: 180,
    colorDark: "#071629",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}

console.log("Digital Business Card is ready!");
