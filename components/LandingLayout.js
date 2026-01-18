export default function LandingLayout({ content }) {
  return (
    <div>

      {/* HERO */}
<section className="w3-container w3-center w3-padding-64" style={{
  backgroundImage: "url('/images/hero-bg.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center"
}}>
  <h1 className="w3-xxxlarge w3-text-white">
    {content.heroTitle}
  </h1>

  <p className="w3-large w3-text-light-grey">
    {content.heroSubtitle}
  </p>

  <div className="w3-margin-top">
    <a href="/watch-vr-videos" className="w3-button w3-blue w3-margin">
      {content.ctaWatch}
    </a>
    <a href="/create-vrwebsite" className="w3-button w3-black w3-margin">
      {content.ctaCreate}
    </a>
  </div>
</section>


 {/* FEATURED TOOLS */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <h2 className="w3-center w3-text-white w3-margin-bottom">
    {content.toolsTitle}
  </h2>

  <div className="w3-row-padding w3-margin-top">

    {/* Card 1 */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "20px",
          borderRadius: "16px",
          minHeight: "420px"
        }}
      >
        <img
          src="/images/tool-vr-video.png"
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
        <h3 className="w3-text-white w3-margin-top">
          {content.tool1Title}
        </h3>
        <p className="w3-text-light-grey">
          {content.tool1Desc}
        </p>
        <a
          href="/watch-vr-videos"
          className="w3-button w3-blue w3-round-large"
        >
          {content.tool1Cta}
        </a>
      </div>
    </div>

    {/* Card 2 */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "20px",
          borderRadius: "16px",
          minHeight: "420px"
        }}
      >
        <img
          src="/images/tool-vrverse.png"
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
        <h3 className="w3-text-white w3-margin-top">
          {content.tool2Title}
        </h3>
        <p className="w3-text-light-grey">
          {content.tool2Desc}
        </p>
        <a
          href="/create-vrwebsite"
          className="w3-button w3-blue w3-round-large"
        >
          {content.tool2Cta}
        </a>
      </div>
    </div>

    {/* Card 3 */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "20px",
          borderRadius: "16px",
          minHeight: "420px"
        }}
      >
        <img
          src="/images/tool-ai-web.png"
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
        <h3 className="w3-text-white w3-margin-top">
          {content.tool3Title}
        </h3>
        <p className="w3-text-light-grey">
          {content.tool3Desc}
        </p>
        <a
          href="/create-vrwebsite"
          className="w3-button w3-blue w3-round-large"
        >
          {content.tool3Cta}
        </a>
      </div>
    </div>

  </div>
</section>




    {/* WHY TEAMS TRUST BUILDVR */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <h2 className="w3-center w3-text-white w3-margin-bottom">
    {content.trustTitle}
  </h2>

  <div className="w3-row-padding w3-margin-top">

    <div className="w3-col m3">
      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          textAlign: "center"
        }}
      >
        <h2 className="w3-text-white">10,000+</h2>
        <p className="w3-text-light-grey">{content.stat1}</p>
      </div>
    </div>

    <div className="w3-col m3">
      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          textAlign: "center"
        }}
      >
        <h2 className="w3-text-white">1,200+</h2>
        <p className="w3-text-light-grey">{content.stat2}</p>
      </div>
    </div>

    <div className="w3-col m3">
      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          textAlign: "center"
        }}
      >
        <h2 className="w3-text-white">99.95%</h2>
        <p className="w3-text-light-grey">{content.stat3}</p>
      </div>
    </div>

    <div className="w3-col m3">
      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          textAlign: "center"
        }}
      >
        <h2 className="w3-text-white">3×</h2>
        <p className="w3-text-light-grey">{content.stat4}</p>
      </div>
    </div>

  </div>
</section>


{/* BUILDVR IN GLOBAL NEWS */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <h2 className="w3-center w3-text-white">
    {content.newsTitle}
  </h2>

  <p className="w3-center w3-text-light-grey" style={{ maxWidth: "720px", margin: "16px auto 40px" }}>
    {content.newsSubtitle}
  </p>

  <div className="w3-row-padding">

    {/* TechBullion */}
    <div className="w3-col m4">
      <div style={{
        background: "#0b1220",
        padding: "24px",
        borderRadius: "16px",
        minHeight: "220px"
      }}>
        <img src="/images/news-techbullion.png" height="28" />
        <h4 className="w3-text-white w3-margin-top">TechBullion</h4>
        <p className="w3-text-light-grey">{content.news1}</p>
      </div>
    </div>

    {/* BTM */}
    <div className="w3-col m4">
      <div style={{
        background: "#0b1220",
        padding: "24px",
        borderRadius: "16px",
        minHeight: "220px"
      }}>
        <img src="/images/news-btm.png" height="28" />
        <h4 className="w3-text-white w3-margin-top">Business to Mark</h4>
        <p className="w3-text-light-grey">{content.news2}</p>
      </div>
    </div>

    {/* Digital Journal */}
    <div className="w3-col m4">
      <div style={{
        background: "#0b1220",
        padding: "24px",
        borderRadius: "16px",
        minHeight: "220px"
      }}>
        <img src="/images/news-digitaljournal.png" height="28" />
        <h4 className="w3-text-white w3-margin-top">Digital Journal</h4>
        <p className="w3-text-light-grey">{content.news3}</p>
      </div>
    </div>

  </div>

  <div className="w3-row-padding w3-margin-top">

    {/* Techs Slash */}
    <div className="w3-col m6">
      <div style={{
        background: "#0b1220",
        padding: "24px",
        borderRadius: "16px"
      }}>
        <img src="/images/news-techslash.png" height="28" />
        <h4 className="w3-text-white w3-margin-top">Techs Slash</h4>
        <p className="w3-text-light-grey">{content.news4}</p>
      </div>
    </div>

    {/* CTO Club */}
    <div className="w3-col m6">
      <div style={{
        background: "#0b1220",
        padding: "24px",
        borderRadius: "16px"
      }}>
        <img src="/images/news-ctoclub.png" height="28" />
        <h4 className="w3-text-white w3-margin-top">The CTO Club</h4>
        <p className="w3-text-light-grey">{content.news5}</p>
      </div>
    </div>

  </div>
</section>


{/* TRUSTED BY REVIEW PLATFORMS */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <h2 className="w3-center w3-text-white">
    {content.reviewsTitle}
  </h2>

  <p
    className="w3-center w3-text-light-grey"
    style={{ maxWidth: "720px", margin: "16px auto 40px" }}
  >
    {content.reviewsSubtitle}
  </p>

  <div className="w3-row-padding">

    {/* G2 */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "28px",
          borderRadius: "16px",
          minHeight: "220px",
          textAlign: "center"
        }}
      >
        <img src="/images/review-g2.png" height="40" />
        <h4 className="w3-text-white w3-margin-top">G2</h4>
        <p className="w3-text-light-grey">{content.review1}</p>
      </div>
    </div>

    {/* Capterra */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "28px",
          borderRadius: "16px",
          minHeight: "220px",
          textAlign: "center"
        }}
      >
        <img src="/images/review-capterra.png" height="40" />
        <h4 className="w3-text-white w3-margin-top">Capterra</h4>
        <p className="w3-text-light-grey">{content.review2}</p>
      </div>
    </div>

    {/* Product Hunt */}
    <div className="w3-col m4">
      <div
        style={{
          background: "#0b1220",
          padding: "28px",
          borderRadius: "16px",
          minHeight: "220px",
          textAlign: "center"
        }}
      >
        <img src="/images/review-producthunt.png" height="40" />
        <h4 className="w3-text-white w3-margin-top">Product Hunt</h4>
        <p className="w3-text-light-grey">{content.review3}</p>
      </div>
    </div>

  </div>
</section>



    {/* TRUSTED BY TEAMS */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <h3 className="w3-center w3-text-white w3-margin-bottom">
    {content.teamsTitle}
  </h3>

  <div
    className="w3-row-padding w3-center"
    style={{ marginTop: "32px" }}
  >
    <img src="/images/logo-avroko.png" height="40" style={{ margin: "0 24px" }} />
    <img src="/images/logo-greenvolt.png" height="40" style={{ margin: "0 24px" }} />
    <img src="/images/logo-freshbites.png" height="40" style={{ margin: "0 24px" }} />
    <img src="/images/logo-skyline.png" height="40" style={{ margin: "0 24px" }} />
    <img src="/images/logo-instride.png" height="40" style={{ margin: "0 24px" }} />
  </div>
</section>

{/* TESTIMONIALS */}
<section
  className="w3-container w3-padding-64"
  style={{ background: "#020617" }}
>
  <div className="w3-row-padding">

    {/* Big testimonial */}
    <div className="w3-col m6">
      <div
        style={{
          background: "#0b1220",
          padding: "32px",
          borderRadius: "16px",
          height: "100%"
        }}
      >
        <p className="w3-text-yellow">★★★★★</p>
        <p className="w3-text-white w3-large">
          “{content.testimonialMain}”
        </p>
        <p className="w3-text-light-grey">
          {content.testimonialMainAuthor}
        </p>
      </div>
    </div>

    {/* Right column testimonials */}
    <div className="w3-col m6">

      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          marginBottom: "16px"
        }}
      >
        <p className="w3-text-yellow">★★★★★</p>
        <p className="w3-text-white">“{content.testimonial2}”</p>
        <p className="w3-text-light-grey">{content.testimonial2Author}</p>
      </div>

      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px",
          marginBottom: "16px"
        }}
      >
        <p className="w3-text-yellow">★★★★★</p>
        <p className="w3-text-white">“{content.testimonial3}”</p>
        <p className="w3-text-light-grey">{content.testimonial3Author}</p>
      </div>

      <div
        style={{
          background: "#0b1220",
          padding: "24px",
          borderRadius: "16px"
        }}
      >
        <p className="w3-text-yellow">★★★★★</p>
        <p className="w3-text-white">“{content.testimonial4}”</p>
        <p className="w3-text-light-grey">{content.testimonial4Author}</p>
      </div>

    </div>
  </div>
</section>


    </div>
  );
}
