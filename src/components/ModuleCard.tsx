import Link from 'next/link';
import styles from '../styles/ModuleCard.module.css';

type ModuleCardProps = {
  icon: string;
  name: string;
  desc: string;
  href: string;
};

export default function ModuleCard({ icon, name, desc, href }: ModuleCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.title}>{name}</h3>
      <p className={styles.description}>{desc}</p>
    </Link>
  );
}
