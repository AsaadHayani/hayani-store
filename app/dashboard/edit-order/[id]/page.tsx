"use client";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Label,
  Input,
  Form,
  Select,
  Loading,
  RadioOrder,
  useQuery,
  useMutation,
  toast,
  ErrorMessage,
} from "@/app/exports";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

type OrderStatus =
  | "pending"
  | "cancelled"
  | "confirmed"
  | "delivered"
  | "shipped";

interface OrderProductProps {
  product: string;
  quantity: number;
}

const Page = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [form, setForm] = useState<{
    products: OrderProductProps[];
    payment: {
      method: "cash" | "card";
      paid: boolean;
    };
    status: OrderStatus;
    address: string;
  }>({
    products: [],
    payment: {
      method: "cash",
      paid: false,
    },
    status: "pending",
    address: "",
  });

  const { data: products } = useQuery({
    queryKey: [CONSTANTS.PRODUCTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.PRODUCTS);
      return data;
    },
  });

  const { data, isPending, isError } = useQuery({
    queryKey: [CONSTANTS.ORDERS, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.ORDERS}/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setForm({
        products: data.products.map((p: any) => ({
          product: typeof p.product === "string" ? p.product : p.product._id,
          quantity: p.quantity,
        })),
        payment: data.payment,
        status: data.status,
        address: data.address,
      });
    }
  }, [data]);

  const handleQuantityChange = (productId: string, value: string) => {
    const quantity = parseInt(value, 10);

    setForm((prev) => {
      if (value === "" || isNaN(quantity) || quantity <= 0) {
        return {
          ...prev,
          products: prev.products.filter((p) => p.product !== productId),
        };
      }

      const exists = prev.products.find((p) => p.product === productId);

      if (exists) {
        return {
          ...prev,
          products: prev.products.map((p) =>
            p.product === productId ? { ...p, quantity } : p
          ),
        };
      }

      return {
        ...prev,
        products: [...prev.products, { product: productId, quantity }],
      };
    });
  };

  const updateMutation = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.put(`${CONSTANTS.ORDERS}/${id}`, form);
      return data;
    },
    onSuccess: () => {
      toast.success("Order updated successfully");
      router.push("/dashboard/orders");
    },
    onError: () => toast.error("Update failed"),
  });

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

    updateMutation.mutate();
  };

  return (
    <Form handleSubmit={handleSubmit}>
      {(isPending || updateMutation.isPending) && <Loading />}
      {isError && <ErrorMessage />}

      {products?.map((product: any) => {
        const selectedProduct = form.products.find(
          (p) => p.product === product._id
        );

        return (
          <div key={product._id} className="flex justify-evenly items-center">
            <span>
              {product.name} — ${product.price}
            </span>

            <input
              type="number"
              min={0}
              placeholder="Quantity"
              value={selectedProduct?.quantity ?? ""}
              onChange={(e) =>
                handleQuantityChange(product._id, e.target.value)
              }
            />
          </div>
        );
      })}

      <RadioOrder
        check1={form.payment.method === "cash"}
        onChange1={() =>
          setForm({
            ...form,
            payment: {
              ...form.payment,
              method: "cash",
            },
          })
        }
        check2={form.payment.method === "card"}
        onChange2={() =>
          setForm({
            ...form,
            payment: {
              ...form.payment,
              method: "card",
            },
          })
        }
      />

      <Label htmlFor="address" text="Order Address" />
      <Input
        name="address"
        type="text"
        placeholder="Order address"
        value={form.address}
        onChange={(e) =>
          setForm({
            ...form,
            address: e.target.value,
          })
        }
      />

      <Label htmlFor="status" text="Order Status" />
      <Select
        value={form.status}
        onChange={(e) =>
          setForm({
            ...form,
            status: e.target.value as OrderStatus,
          })
        }
      >
        <option value="pending">Pending</option>
        <option value="cancelled">Canceled</option>
        <option value="confirmed">Confirmed</option>
        <option value="delivered">Delivered</option>
        <option value="shipped">Shipped</option>
      </Select>

      <Button text="Update Order" isPending={updateMutation.isPending} />
    </Form>
  );
};

export default Page;
