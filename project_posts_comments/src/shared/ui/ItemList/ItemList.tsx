import type { ReactNode } from "react";

type ItemListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
};

export function ItemList<T>({ items, renderItem }: ItemListProps<T>) {
  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>{renderItem(item, index)}</div>
      ))}
    </div>
  );
}
