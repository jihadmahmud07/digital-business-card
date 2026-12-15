
document.addEventListener("DOMContentLoaded", function () {

  const profileURL =
    "https://jihadmahmud07.github.io/digital-business-card/";

  const qrContainer = document.getElementById("qrcode");

  if (!qrContainer) {
    console.error("QR Code container not found!");
    return;
  }

  if (typeof QRCode === "undefined") {
    console.error("QR Code library not loaded!");
    qrContainer.textContent = "QR Code loading failed";
    return;
  }

  qrContainer.innerHTML = "";

  new QRCode(qrContainer, {
    text: profileURL,
    width: 200,
    height: 200,
    colorDark: "#071629",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

});
