import { ChevronLeft, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";

type ContactAction = "contact-one" | "contact-two";

const options: Array<{
  id: ContactAction;
  title: string;
  description: string;
  icon: typeof ShieldCheck;
  emphasized?: boolean;
}> = [
  {
    id: "contact-one",
    title: "تواصل معنا",
    description: "للاطلاع على جميع التفاصيل عبر واتساب",
    icon: MessageCircle,
  },
  {
    id: "contact-two",
    title: "تواصل معنا",
    description: "للاطلاع على جميع التفاصيل عبر واتساب",
    icon: MessageCircle,
    emphasized: true,
  },
];

const whatsappUrl = "https://wa.me/966566704411";
const institutionEmail = "info@alsuranancen.com";

export default function Home() {
  return (
    <main className="insurance-page" dir="rtl">
      <div className="ambient ambient-top" aria-hidden="true" />
      <div className="ambient ambient-bottom" aria-hidden="true" />
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />

      <section className="insurance-panel" aria-labelledby="page-title">
        <div className="hero-icon" aria-hidden="true">
          <ShieldCheck strokeWidth={1.9} />
        </div>

        <p className="eyebrow">أهلاً بكم</p>
        <h1 id="page-title">أثير لخدمات معاملات التأمين</h1>
        <p className="subtitle">تواصل معنا للاطلاع على جميع التفاصيل</p>

        <section className="institution-details" aria-label="بيانات المؤسسة">
          <div className="detail-item">
            <span className="detail-icon" aria-hidden="true">
              <MapPin strokeWidth={1.8} />
            </span>
            <span className="detail-copy">
              <small>العنوان</small>
              <strong>حي الملك فهد، الرياض 11126، المملكة العربية السعودية</strong>
            </span>
          </div>

          <a className="detail-item detail-link" href={`mailto:${institutionEmail}`}>
            <span className="detail-icon" aria-hidden="true">
              <Mail strokeWidth={1.8} />
            </span>
            <span className="detail-copy">
              <small>البريد الإلكتروني</small>
              <strong dir="ltr">{institutionEmail}</strong>
            </span>
          </a>

          <a className="detail-item detail-link" href="tel:0566704411">
            <span className="detail-icon" aria-hidden="true">
              <Phone strokeWidth={1.8} />
            </span>
            <span className="detail-copy">
              <small>رقم الهاتف</small>
              <strong dir="ltr">0566704411</strong>
            </span>
          </a>
        </section>

        <div className="options-list" aria-label="التواصل عبر واتساب">
          {options.map((option) => {
            const Icon = option.icon;

            return (
              <a
                key={option.id}
                href={whatsappUrl}
                className={`insurance-option ${
                  option.emphasized ? "insurance-option--accent" : ""
                }`}
                aria-label={`${option.title} ${option.description}`}
              >
                <span className="option-icon" aria-hidden="true">
                  <Icon strokeWidth={1.9} />
                </span>

                <span className="option-copy">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>

                <ChevronLeft className="option-arrow" strokeWidth={1.65} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
