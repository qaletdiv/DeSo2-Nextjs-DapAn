import { addReadingLogAction } from "./action"
import styles from "./add-log.module.css"

export default async function AddLogPage({ params }) {
  const { id } = await params;
  
  return (
    <div className={styles.container}>
      <h1>Thêm Ghi Chú/Trạng Thái Đọc</h1>

      <form action={addReadingLogAction} className={styles.form}>
        <input type="hidden" name="publicationId" value={id} />

        <div className={styles.formGroup}>
          <label htmlFor="rating">Đánh giá (1-5):</label>
          <select id="rating" name="rating" required>
            <option value="">-- Chọn đánh giá --</option>
            <option value="1">1 - Rất tệ</option>
            <option value="2">2 - Tệ</option>
            <option value="3">3 - Bình thường</option>
            <option value="4">4 - Tốt</option>
            <option value="5">5 - Xuất sắc</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="status">Trạng thái đọc:</label>
          <select id="status" name="status" required>
            <option value="">-- Chọn trạng thái --</option>
            <option value="Planned">Đã lên kế hoạch</option>
            <option value="Reading">Đang đọc</option>
            <option value="Completed">Hoàn thành</option>
            <option value="Dropped">Đã bỏ dở</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="notes">Ghi chú:</label>
          <textarea id="notes" name="notes" placeholder="Nhập ghi chú của bạn..." required></textarea>
        </div>

        <button type="submit" className={styles.submitButton}>
          Lưu Ghi Chú
        </button>
      </form>
    </div>
  )
}
