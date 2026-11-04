import styles from "./SectionHeading.module.scss";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
}

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <p className={styles.heading__eyebrow}>{eyebrow}</p>
      <h2 id={id} className={styles.heading__title}>
        {title}
      </h2>
    </div>
  );
}
