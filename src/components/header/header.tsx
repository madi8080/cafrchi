import "./style.css";
function Header(attrs: { cafeName: string; logo: any }) {
  return (
    <header className="cafechi-header-container">
      <img
        src={attrs.logo}
        alt={attrs.cafeName}
        style={{ width: 300, height: 300 }}
        className="cafechi-header-logo"
      />
      <h1 className="cafechi-header-cafe-name">caf&#233; cafechi </h1>
    </header>
  );
}

export default Header;
