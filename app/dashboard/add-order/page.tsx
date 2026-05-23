"use client";
import { useState } from "react";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Label,
  useMutation,
  useQuery,
  toast,
  Input,
  Select,
  Loading,
  RadioOrder,
  Form,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import { useRouter } from "next/navigation";

type OrderStatus =
  | "pending"
  | "cancelled"
  | "confirmed"
  | "delivered"
  | "shipped";

interface OrderProps {
  product: string;
  quantity: number;
}

interface ProductProps {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState<{
    products: OrderProps[];
    payment: "cash" | "card";
    status: OrderStatus;
    address: string;
  }>({
    products: [],
    payment: "cash",
    status: "pending",
    address: "",
  });

  const { data, isPending, isError } = useQuery({
    queryKey: [CONSTANTS.PRODUCTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.PRODUCTS);
      return data;
    },
  });

  const { mutate, isPending: updating } = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post(CONSTANTS.ORDERS, {
        products: form.products,
        payment: form.payment,
        status: form.status,
        address: form.address,
      });
      return data;
    },
    onSuccess: () => {
      toast.success("Order created successfully");
      router.push("/dashboard/orders");
      setForm({
        products: [],
        payment: "cash",
        status: "pending",
        address: "",
      });
    },
    onError: () => toast.error("Failed to create order"),
  });

  const toggleProduct = (productId: string, quantity: number) => {
    setForm((prev) => {
      if (!quantity || quantity <= 0) {
        return {
          ...prev,
          products: prev.products.filter((p) => p.product !== productId),
        };
      }

      const exist = prev.products.find((p) => p.product === productId);

      if (exist) {
        return {
          ...prev,
          products: prev.products.map((p) =>
            p.product === productId ? { ...p, quantity } : p
          ),
        };
      }

      return {
        ...prev,
        products: [
          ...prev.products,
          {
            product: productId,
            quantity,
          },
        ],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.products.length === 0) {
      toast.error("Please select at least one product");
      return;
    }

    if (!form.address) {
      toast.error("Please enter address");
      return;
    }

    mutate();
  };

  return (
    <>
      {isPending && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}

      <Form handleSubmit={handleSubmit}>
        {data?.map(({ _id, name, price }: ProductProps) => (
          <div key={_id} className="flex justify-around">
            <div>
              {name} — ${price}
            </div>

            <input
              type="number"
              min={0}
              placeholder="Quantity"
              value={
                form.products.find((p) => p.product === _id)?.quantity || ""
              }
              onChange={(e) => toggleProduct(_id, Number(e.target.value))}
            />
          </div>
        ))}

        <RadioOrder
          check1={form.payment === "cash"}
          onChange1={() =>
            setForm({
              ...form,
              payment: "cash",
            })
          }
          check2={form.payment === "card"}
          onChange2={() =>
            setForm({
              ...form,
              payment: "card",
            })
          }
        />

        <div className="space-y-2">
          <Label htmlFor="address" text="Order address" />
          <Input
            type="text"
            name="address"
            placeholder="Order address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <Label htmlFor="status" text="Order Status" />
          <Select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as OrderStatus })
            }
          >
            <option value="pending">Pending</option>
            <option value="cancelled">Canceled</option>
            <option value="delivered">Delivered</option>
            <option value="confirmed">Confirmed</option>
            <option value="shipped">Shipped</option>
          </Select>
        </div>

        <Button text="Add Order" isPending={updating} />
      </Form>
    </>
  );
};

export default Page;
