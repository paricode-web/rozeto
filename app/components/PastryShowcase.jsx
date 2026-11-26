// بدون فایل CSS جدا — استایل‌ها داخل خود کامپوننت هستن.
// عکس رو بذار تو public/pastry-tictactoe.png (نسخهٔ pastry-cropped.png)
// چیدمان در همهٔ سایزها یکیه: متن | خط عمودی | عکس سمت راست

export default function PastryShowcase({
  eyebrow = "Pastry",
  title = "Your move.",
  description = [
    "Berry danishes and cinnamon swirls, baked fresh every morning in our kitchen.",
    "Pick your favourite, or take one of each. Nobody is keeping score.",
  ],
  ctaLabel = "See pastry",
  ctaHref = "/menu#pastry",
  image = "/images/PastryShowcase.png",
  imageAlt = "Berry danishes and cinnamon swirls arranged like a game of tic-tac-toe",
  reverse = false, // true => عکس سمت چپ، متن سمت راست
}) {
  return (
    <section className="pastryx">
      <div className={`pastryx__inner${reverse ? " pastryx__inner--reverse" : ""}`}>
        <div className="pastryx__text">
          <span className="pastryx__dash" />
          <p className="pastryx__eyebrow">{eyebrow}</p>
          <h2 className="pastryx__title">{title}</h2>
          {description.map((p, i) => (
            <p className="pastryx__desc" key={i}>
              {p}
            </p>
          ))}
          <a className="pastryx__cta" href={ctaHref}>
            {ctaLabel}
          </a>
        </div>

        <div className="pastryx__media">
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
      </div>

      <style>{`
        .pastryx {
          background: #FAF4EA;
          padding: 96px 24px;
        }
        .pastryx__inner {
          max-width: 1248px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: stretch;
        }
        .pastryx__inner--reverse .pastryx__text { order: 2; }
        .pastryx__inner--reverse .pastryx__media { order: 1; }

        /* متن — سمت چپ، با خط عمودی بین متن و عکس */
        .pastryx__text {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 8px 48px 8px 0;
          border-right: 1.5px solid rgba(2, 93, 72, 0.35);
        }

        .pastryx__dash {
          display: block;
          width: 32px;
          height: 3px;
          margin-bottom: 20px;
          background: #FF6750;
          border-radius: 2px;
        }
        .pastryx__eyebrow {
          margin: 0 0 12px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #025D48;
        }
        .pastryx__title {
          margin: 0 0 24px;
          font-family: inherit;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 700;
          line-height: 1.05;
          color: #025D48;
        }
        .pastryx__desc {
          margin: 0 0 16px;
          font-family: inherit;
          font-size: 17px;
          font-weight: 600;
          line-height: 1.6;
          color: #0A2723;
        }
        .pastryx__cta {
          display: inline-block;
          margin-top: 16px;
          padding: 14px 28px;
          border-radius: 999px;
          background: #025D48;
          color: #FAF4EA;
          font-family: inherit;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease;
          align-self: flex-start;
        }
        .pastryx__cta:hover { background: #01493a; transform: translateY(-1px); }

        .pastryx__media {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 48px;
        }
        .pastryx__media img {
          display: block;
          width: 100%;
          max-width: 520px;
          max-height: 680px;
          height: auto;
          object-fit: contain;
        }

        /* تبلت و موبایل: همون چیدمان دسکتاپ (دو ستون کنار هم)، فقط کوچک‌تر */
        @media (max-width: 860px) {
          .pastryx { padding: 64px 20px; }
          .pastryx__text { padding-right: 24px; }
          .pastryx__media { padding-left: 24px; }
          .pastryx__title { font-size: 34px; margin-bottom: 16px; }
          .pastryx__desc { font-size: 15px; line-height: 1.55; margin-bottom: 12px; }
          .pastryx__cta { margin-top: 8px; padding: 12px 24px; font-size: 14px; }
        }
        @media (max-width: 520px) {
          .pastryx { padding: 40px 14px; }
          .pastryx__inner { grid-template-columns: 1fr 1fr; }
          .pastryx__text { padding-right: 12px; }
          .pastryx__media { padding-left: 12px; }
          .pastryx__dash { width: 24px; height: 2px; margin-bottom: 12px; }
          .pastryx__eyebrow { font-size: 10px; letter-spacing: 0.14em; margin-bottom: 8px; }
          .pastryx__title { font-size: 24px; margin-bottom: 10px; }
          .pastryx__desc { font-size: 12px; line-height: 1.5; margin-bottom: 8px; }
          .pastryx__cta { margin-top: 6px; padding: 9px 18px; font-size: 12px; }
        }
      `}</style>
    </section>
  );
}
