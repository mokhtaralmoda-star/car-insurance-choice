import { useState } from "react";
import { CarFront, ChevronLeft, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

type InsuranceType = "third-party" | "comprehensive";

const options: Array<{
  id: InsuranceType;
  title: string;
  description: string;
  icon: typeof ShieldCheck;
  emphasized?: boolean;
}> = [
  {
    id: "third-party",
    title: "التأمين ضد الغير",
    description: "تغطية مسؤوليتك تجاه الطرف الآخر",
    icon: ShieldCheck,
  },
  {
    id: "comprehensive",
    title: "التأمين الشامل",
    description: "حماية أوسع لك ولسيارتك",
    icon: CarFront,
    emphasized: true,
  },
];

export default function Home() {
  const [selected, setSelected] = useState<InsuranceType | null>(null);

  const chooseInsurance = (id: InsuranceType, title: string) => {
    setSelected(id);
    toast.success(`تم اختيار ${title}`, {
      description: "يمكنك الآن المتابعة لإكمال بيانات التأمين.",
      position: "top-center",
    });
  };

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

        <p className="eyebrow">تأمين سيارتك يبدأ من هنا</p>
        <h1 id="page-title">اختر نوع التأمين</h1>
        <p className="subtitle">حدد التغطية المناسبة لك للمتابعة</p>

        <div className="options-list" aria-label="أنواع التأمين">
          {options.map((option) => {
            const Icon = option.icon;
            const isSelected = selected === option.id;

            return (
              <button
                key={option.id}
                type="button"
                className={`insurance-option ${
                  option.emphasized ? "insurance-option--accent" : ""
                } ${isSelected ? "is-selected" : ""}`}
                onClick={() => chooseInsurance(option.id, option.title)}
                aria-pressed={isSelected}
              >
                <span className="option-icon" aria-hidden="true">
                  <Icon strokeWidth={1.9} />
                </span>

                <span className="option-copy">
                  <strong>{option.title}</strong>
                  <small>{option.description}</small>
                </span>

                <ChevronLeft className="option-arrow" strokeWidth={1.65} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
