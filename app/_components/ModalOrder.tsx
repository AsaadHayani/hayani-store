import { SquarePen, Trash2 } from "lucide-react";
import { ModalLayout, Link } from "@/app/exports";

interface UserProps {
  _id: string;
  name: string;
}

interface OneProductProps {
  _id: string;
  name: string;
  category: {
    name: string;
  };
}

interface ProductProps {
  _id: string;
  product: OneProductProps;
  quantity: number;
}

interface OrderProps {
  _id: string;
  products: ProductProps[];
  total: number;
  user: UserProps;
  payment: {
    method: string;
    paid: boolean;
  };
  status: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

interface ModalOrderProps {
  order: OrderProps;
  setIsOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const ModalOrder = ({ order, setIsOpen, handleDelete }: ModalOrderProps) => (
  <ModalLayout setOpen={setIsOpen}>
    <h3 className="text-xl text-gradient">
      {order.user?.name} Order Information
    </h3>
    <p>Products: {order.products.map((p) => p.product?.name).join(", ")}</p>
    <p>
      Quantities:{" "}
      {order.products.map((p) => p.quantity).join(", ") +
        " => " +
        order.products.reduce(
          (sum: number, p: ProductProps) => sum + p.quantity,
          0
        )}
    </p>
    <p>Total: {order.total}$</p>
    <p>Status: {order.status}</p>
    <p>Address: {order.address}</p>
    <p>Method: {order.payment.method}</p>
    <p>Paid: {order.payment.paid ? "Yes" : "No"}</p>
    <p>Created At: {order.createdAt.slice(0, 10)}</p>
    <p>Updated At: {order.updatedAt.slice(0, 10)}</p>

    <div className="flex justify-evenly">
      <Link
        href={`/dashboard/edit-order/${order._id}`}
        className="my-btn bg-gradient text-white"
      >
        <SquarePen />
      </Link>
      <button
        onClick={() => {
          handleDelete();
          setIsOpen(false);
        }}
        className="bg-red-600 text-white"
      >
        <Trash2 />
      </button>
    </div>
  </ModalLayout>
);

export default ModalOrder;
