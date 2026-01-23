export default function Home() {
  return (
    <div className="w3-container w3-center w3-padding-64">
      <h1 className="w3-xxlarge">BuildVR Landing Pages</h1>
      <p className="w3-large w3-opacity">
        Country-specific landing pages setup complete.
      </p>

      <p className="w3-margin-top">
        Go to:
      </p>

      <ul className="w3-ul w3-center" style={{ maxWidth: "400px", margin: "auto" }}>
         <li><a href="/de">Germany (DE)</a></li>
  <li><a href="/nl">Netherlands (NL)</a></li>
  <li><a href="/br">Brazil (PT)</a></li>
  <li><a href="/fr">France (FR)</a></li>
  <li><a href="/ae">UAE (AR)</a></li>
  <li><a href="/zh">China (ZH)</a></li>

      </ul>
    </div>
  );
}
