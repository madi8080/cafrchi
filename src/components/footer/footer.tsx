import QRCode from "react-qr-code";
import "./style.css";

function Footer(attrs: { instagram: string }) {
  return (
    <footer>
      <footer className="cafechi-footer-container">منتظر عشق شما</footer>

      <div className="cafechi-footer-QR-container">
        <QRCode value={"https://instagram.com/" + attrs.instagram} size={150} />
      </div>
    </footer>
  );
}

export default Footer;
