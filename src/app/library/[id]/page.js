import Image from "next/image";
import Link from "next/link";
import ReadingLogList from "./reading-log-list";
import styles from "./detail.module.css";

async function getPublication(id) {
  const res = await fetch(`http://localhost:8080/api/publications/${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch publication");
  return res.json();
}

async function getReadingLogs(publicationId) {
  const res = await fetch(
    `http://localhost:8080/api/reading-logs/${publicationId}`,
    {
      next: { revalidate: 3600 },
    }
  );
  if (!res.ok) throw new Error("Failed to fetch reading logs");
  return res.json();
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const publication = await getPublication(resolvedParams.id);
  return {
    title: publication.title,
  };
}

export async function generateStaticParams() {
  const publications = await fetch(
    "http://localhost:8080/api/publications"
  ).then((r) => r.json());
  return publications.map((pub) => ({
    id: pub.id.toString(),
  }));
}

export default async function DetailPage({ params }) {
  const resolvedParams = await params;
  const [publication, logs] = await Promise.all([
    getPublication(resolvedParams.id),
    getReadingLogs(resolvedParams.id),
  ]);

  return (
    <div className={styles.container}>
      <Link href="/library" className={styles.backLink}>
        ← Quay lại
      </Link>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          <Image
            src={publication.image}
            alt={publication.title}
            width={250}
            height={350}
            unoptimized
          />
        </div>

        <div className={styles.infoSection}>
          <h1>{publication.title}</h1>
          <p className={styles.author}>Tác giả: {publication.author}</p>
          <p className={styles.type}>Loại: {publication.type}</p>
          <p className={styles.year}>Năm: {publication.year}</p>
          <Link
            href={`/library/${resolvedParams.id}/add-log`}
            className={styles.addButton}
          >
            + Thêm Ghi Chú/Trạng Thái
          </Link>
        </div>
      </div>

      <div className={styles.logsSection}>
        <h2>Lịch Sử Đọc</h2>
        <ReadingLogList initialLogs={logs} publicationId={resolvedParams.id} />
      </div>
    </div>
  );
}
