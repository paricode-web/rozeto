import { contact } from "@/lib/menu";

export default function Visit() {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="container visit__inner">
        <div className="visit__title">
          <div className="rule" aria-hidden="true" />
          <h2 id="visit-title" className="t-display">
            Find us
          </h2>
        </div>
        <div className="visit__item">
          <p className="t-caption visit__label">Address</p>
          <p className="t-lead">{contact.address}</p>
        </div>
        <div className="visit__item">
          <p className="t-caption visit__label">Phone</p>
          <p className="t-lead">{contact.phone}</p>
        </div>
        <div className="visit__item">
          <p className="t-caption visit__label">Hours</p>
          <p className="t-lead">{contact.hours}</p>
        </div>
      </div>
    </section>
  );
}
