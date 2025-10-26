"use client";

import { useSelector, useDispatch } from "react-redux";
import styles from "./reading-log-list.module.css";
import { setFilter, setSort } from "@/app/redux/slices/readingLogFilterSlice";

export default function ReadingLogList({ initialLogs }) {
  const dispatch = useDispatch();
  const { sortBy, filterByStatus } = useSelector(
    (state) => state.readingLogFilter
  );

  const filteredLogs = initialLogs.filter((log) => {
    if (filterByStatus === "All") return true;
    return log.status === filterByStatus;
  });

  const sortedLogs = [...filteredLogs].sort((a, b) => {
    if (sortBy === "Newest") return b.id - a.id;
    if (sortBy === "Oldest") return a.id - b.id;
    if (sortBy === "Highest Rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div>
      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <label>Sắp xếp:</label>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSort(e.target.value))}
          >
            <option value="Newest">Mới nhất</option>
            <option value="Oldest">Cũ nhất</option>
            <option value="Highest Rating">Đánh giá cao nhất</option>
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label>Lọc theo trạng thái:</label>
          <select
            value={filterByStatus}
            onChange={(e) => dispatch(setFilter(e.target.value))}
          >
            <option value="All">Tất cả</option>
            <option value="Planned">Đã lên kế hoạch</option>
            <option value="Reading">Đang đọc</option>
            <option value="Completed">Hoàn thành</option>
            <option value="Dropped">Đã bỏ dở</option>
          </select>
        </div>
      </div>

      {sortedLogs.length === 0 ? (
        <p className={styles.empty}>Chưa có ghi chú nào.</p>
      ) : (
        <div className={styles.logsList}>
          {sortedLogs.map((log) => (
            <div key={log.id} className={styles.logItem}>
              <div className={styles.logHeader}>
                <span className={styles.username}>{log.username}</span>
                <span className={styles.rating}>⭐ {log.rating}/5</span>
                <span className={styles.status}>{log.status}</span>
              </div>
              <p className={styles.notes}>{log.notes}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
