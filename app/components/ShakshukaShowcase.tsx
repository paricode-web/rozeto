// بدون فایل CSS جدا — استایل‌ها داخل خود کامپوننت هستن.
// عکس رو بذار تو public/shakshuka.png (نسخهٔ shakshuka-cropped.png)
// چیدمان در همهٔ سایزها یکیه: عکس سمت چپ | خط عمودی | متن سمت راست

export default function DishShowcase({
  title = "Roseto",
  description = [
    "Inspired by nature, crafted with intention. At Roseto, we turn the finest seasonal ingredients into dishes that tell a story.",
    "More than a meal, Roseto is a culinary journey where every detail is designed to awaken your senses.",
  ],
  tagline = ["Good food", "Brighter moments"],
  image = "/shakshuka.png",
  imageAlt = "Shakshuka and its ingredients",
}) {
  return (
    <section className="dishx">
      <div className="dishx__inner">
        <div className="dishx__media">
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>

        <div className="dishx__text">
          <div>
            <span className="dishx__dash" />
            <h2 className="dishx__title">{title}</h2>
            {description.map((p, i) => (
              <p className="dishx__desc" key={i}>
                {p}
              </p>
            ))}
          </div>

          <div className="dishx__tagline">
            {tagline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .dishx {
          background: #FAF4EA;           /* Cream از پالت فیگما */
          padding: 96px 24px;
        }
        .dishx__inner {
          max-width: 1248px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          align-items: stretch;
        }

        /* عکس — سمت چپ */
        .dishx__media {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-right: 48px;
        }
        .dishx__media img {
          display: block;
          width: 100%;
          max-height: 760px;
          height: auto;
          object-fit: contain;
        }

        /* متن — سمت راست، با خط عمودی */
        .dishx__text {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 48px;
          padding: 8px 0 8px 48px;
          border-left: 1.5px solid rgba(2, 93, 72, 0.35);
        }

        .dishx__dash {
          display: block;
          width: 32px;
          height: 3px;
          margin-bottom: 20px;
          background: #FF6750;
          border-radius: 2px;
        }
        .dishx__title {
          margin: 0 0 24px;
          font-family: inherit;
          font-size: clamp(32px, 3.2vw, 44px);
          font-weight: 700;
          line-height: 1.1;
          color: #025D48;
        }
        .dishx__desc {
          margin: 0 0 16px;
          font-family: inherit;
          font-size: 17px;
          font-weight: 600;
          line-height: 1.6;
          color: #0A2723;
        }
        .dishx__tagline {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #025D48;
        }
        .dishx__tagline span { display: block; }

        /* تبلت: همون چیدمان، فقط کوچک‌تر */
        @media (max-width: 860px) {
          .dishx { padding: 64px 20px; }
          .dishx__inner { grid-template-columns: 1.15fr 1fr; }
          .dishx__media { padding-right: 24px; }
          .dishx__text { padding-left: 24px; gap: 32px; }
          .dishx__title { margin-bottom: 16px; font-size: 30px; }
          .dishx__desc { font-size: 15px; line-height: 1.55; margin-bottom: 12px; }
        }

        /* موبایل: باز هم عکس چپ، متن راست */
        @media (max-width: 520px) {
          .dishx { padding: 40px 14px; }
          .dishx__inner { grid-template-columns: 1.2fr 1fr; }
          .dishx__media { padding-right: 12px; }
          .dishx__text { padding-left: 12px; gap: 20px; }
          .dishx__dash { width: 24px; height: 2px; margin-bottom: 12px; }
          .dishx__title { font-size: 22px; margin-bottom: 10px; }
          .dishx__desc { font-size: 12px; line-height: 1.5; margin-bottom: 8px; }
          .dishx__tagline { font-size: 9px; letter-spacing: 0.12em; }
        }
      `}</style>
    </section>
  );
}
