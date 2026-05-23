"use client";
import {
  Context,
  Loading,
  Title,
  ModalOrder,
  axiosClient,
  CONSTANTS,
  useQuery,
  useMutation,
  toast,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import { Info } from "lucide-react";
import { useContext, useState } from "react";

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

interface OrderProductProps {
  product: ProductProps;
  quantity: number;
}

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

const Page = () => {
  const [openOrderId, setOpenOrderId] = useState<string | null>(null);

  const { data, isPending, isError, refetch } = useQuery<OrderProps[]>({
    queryKey: [CONSTANTS.ORDERS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.ORDERS);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.ORDERS}/${id}`),
    onSuccess: () => {
      toast.success("Order deleted successfully");
      refetch();
    },
    onError: () => {
      toast.error("Failed to delete order");
    },
  });

  const deleteAllMutation = useMutation({
    mutationFn: async () => await axiosClient.delete(CONSTANTS.ORDERS),
    onSuccess: () => {
      toast.success("All orders deleted successfully");
      refetch();
    },
    onError: () => toast.error("Failed to delete orders"),
  });

  const context = useContext(Context);
  const { globalSearch } = context!;

  const filteredOrders = data?.filter((item) =>
    globalSearch === ""
      ? true
      : item.user.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
        item.address.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      <Title
        title="All Orders"
        text="Delete All Orders"
        disabled={data?.length === 0}
        handleDelete={deleteAllMutation.mutate}
      />
      {(isPending ||
        deleteAllMutation.isPending ||
        deleteMutation.isPending) && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}

      <div className="w-full space-y-3">
        {filteredOrders?.map((order: OrderProps) => (
          <div
            key={order._id}
            className="border-gradient rounded-md p-2 flex justify-between items-center"
          >
            <p>
              {order.products.reduce(
                (sum: number, p: ProductProps) => sum + p.quantity,
                0
              )}{" "}
              Products
            </p>
            <p>{order.total}$</p>

            <button
              style={{ borderRadius: 50, padding: 10 }}
              onClick={() => setOpenOrderId(order._id)}
              className="border-gradient"
            >
              <Info />
            </button>
            {openOrderId === order._id && (
              <ModalOrder
                order={order}
                setIsOpen={() => setOpenOrderId(null)}
                handleDelete={() => deleteMutation.mutate(order._id)}
              />
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;
