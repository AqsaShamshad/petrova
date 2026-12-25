import CartEmpty from "./CartEmpty";
import CartItemCard from "./CartItemCard";

interface Props {
  items: any[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
}

export default function CartList({ items, onRemove, onUpdateQuantity }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-light overflow-hidden">
      {items.length > 0 ? (
        <div className="divide-y divide-neutral-light">
          {items.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              onRemove={onRemove}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}
        </div>
      ) : (
         <CartEmpty />
      )}
    </div>
  );
}
