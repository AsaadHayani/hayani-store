import { ModalLayout } from "@/app/exports";
import { SquarePen, Trash2 } from "lucide-react";
import Link from "next/link";

interface ProductProps {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: { url: string };
  isSold: boolean;
  category: {
    _id: string;
    name: string;
  };
  createdAt: string;
}

interface ModalInfoProductProps {
  product: ProductProps;
  setIsOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const InfoProduct = ({
  product,
  setIsOpen,
  handleDelete,
}: ModalInfoProductProps) => (
  <ModalLayout setOpen={setIsOpen}>
    <h3 className="text-2xl text-gradient">{product.name}</h3>
    <p>Description: {product.description}</p>
    <p>Price: {product.price}$</p>
    <p>Category: {product.category.name}</p>
    <p>Is Sold: {product.isSold === true ? "Yes" : "No"}</p>
    <p>Created At: {product.createdAt.slice(0, 10)}</p>
    <div className="flex justify-around">
      <Link
        href={`/dashboard/edit-product/${product._id}`}
        className="my-btn bg-gradient text-white"
      >
        <SquarePen />
      </Link>
      <button onClick={handleDelete} className="bg-red-600 text-white">
        <Trash2 />
      </button>
    </div>
  </ModalLayout>
);

export default InfoProduct;
