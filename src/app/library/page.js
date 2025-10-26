import Image from "next/image";
import Link from "next/link";
import styles from "./library.module.css";

async function getPublications() {
  const res = await fetch("http://localhost:8080/api/publications", {
    next: { tags: ["publications"], revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch publications");
  return res.json();
}

export default async function LibraryPage() {
  const publications = await getPublications();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Thư Viện Cá Nhân</h1>
        <Link href="/login" className={styles.logoutLink}>
          Đăng Xuất
        </Link>
      </header>

      <div className={styles.grid}>
        {publications.map((pub) => (
          <Link
            key={pub.id}
            href={`/library/${pub.id}`}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={pub.image}
                alt={pub.title}
                width={200}
                height={300}
                unoptimized
              />
            </div>
            <div className={styles.info}>
              <h3>{pub.title}</h3>
              <p className={styles.author}>{pub.author}</p>
              <p className={styles.type}>{pub.type}</p>
              <p className={styles.year}>{pub.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
