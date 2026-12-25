import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";

interface Props {
  item: any;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
}

export default function CartItemCard({ item, onRemove, onUpdateQuantity }: Props) {
  return (
    <div className="p-4 sm:p-6 border-b border-neutral-light">
      <div className="flex gap-4">
        <Link href={`/shop/${item.product.id}`} className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
          {item.product.image ? (
            <Image src={item.product.image} alt={item.product.name} fill className="object-cover rounded-lg" />
          ) : (
            <div className="flex items-center justify-center h-full text-neutral-gray">
              <Icon name="image" className="w-6 h-6" />
            </div>
          )}
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex justify-between">
            <Link href={`/shop/${item.product.id}`} className="font-semibold text-neutral-black hover:text-primary">
              {item.product.name}
            </Link>
            <button onClick={() => onRemove(item.id)} className="text-error hover:text-error/80">
              <Icon name="trash-2" className="w-4 h-4" />
            </button>
          </div>

          <p className="text-lg font-bold text-primary mt-1">
            PKR {parseFloat(item.product.price.toString()).toLocaleString()}
          </p>

          <div className="flex items-center gap-2 mt-3 border rounded-lg w-fit">
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="p-2 disabled:opacity-30"
            >
              <Icon name="minus" className="w-4 h-4" />
            </button>
            <span className="px-2">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              disabled={item.quantity >= item.product.stock}
              className="p-2 disabled:opacity-30"
            >
              <Icon name="plus" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
