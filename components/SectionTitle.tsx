
import "./SectionTitle.css";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}: SectionTitleProps) {
  return (
    <div
      className={`section-title ${center ? "center" : ""}`}
    >
      <span className="section-eyebrow">
        <span className="section-eyebrow-line" />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      <span className="section-title-underline">
        <span />
      </span>

      {description && (
        <p>{description}</p>
      )}
    </div>
  );
}
