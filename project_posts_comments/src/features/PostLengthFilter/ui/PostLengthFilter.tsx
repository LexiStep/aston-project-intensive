import React, { type FC } from "react";
import type { LengthFilterType } from "../lib/filterByLength";

import styles from "./PostLengthFilter.module.css";
import { useTheme } from "../../../shared/lib/theme/useTheme";

interface PostLengthFilterProps {
  selected: LengthFilterType;
  onChange: (filter: LengthFilterType) => void;
}

export const PostLengthFilter: FC<PostLengthFilterProps> = ({
  selected,
  onChange,
}) => {
  const { theme } = useTheme();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const filterValue = e.target.value as LengthFilterType;
    onChange(filterValue);
  };

  return (
    <div
      className={`${styles.filterContainer} ${
        theme === "dark" ? styles.darkMode : ""
      }`}
    >
      <label className={styles.label}>
        Фильтрация по длине заголовка:
        <select
          className={`${styles.select} ${
            theme === "dark" ? styles.darkMode : ""
          }`}
          value={selected}
          onChange={handleChange}
        >
          <option value="all">Все посты</option>
          <option value="short">
            Короткие названия постов(до 10 символов)
          </option>
          <option value="long">
            Длинные названия постов(больше 10 символов)
          </option>
        </select>
      </label>
    </div>
  );
};
