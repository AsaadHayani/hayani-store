"use client";
import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Label,
  Input,
  Form,
  Select,
  Textarea,
  InputUpload,
  Loading,
  RadioProduct,
  useQueryClient,
  useQuery,
  useMutation,
  toast,
  ErrorMessage,
} from "@/app/exports";
import Image from "next/image";

interface CategoryProps {
  _id: string;
  name: string;
}

interface ProductProps {
  _id: string;
  name: string;
  description: string;
  price: string;
  isSold: boolean;
  category: CategoryProps;
  image: {
    url: string;
  };
}

const Page = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    isSold: false,
    category: "",
  });

  const [image, setImage] = useState<File | null>(null);

  const { data: product, isPending, isError } = useQuery<ProductProps>({
    queryKey: [CONSTANTS.PRODUCTS, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.PRODUCTS}/${id}`);

      return data;
    },
  });

  const { data: categories } = useQuery<CategoryProps[]>({
    queryKey: [CONSTANTS.CATEGORIES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.CATEGORIES);
      return data;
    },
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        description: product.description,
        price: product.price,
        isSold: product.isSold,
        category: product.category?._id || "",
      });
    }
  }, [product]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      if (image) {
        formData.append("image", image);
      }

      const { data } = await axiosClient.put(
        `${CONSTANTS.PRODUCTS}/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return data;
    },

    onSuccess: () => {
      toast.success("Product updated successfully");

      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.PRODUCTS],
      });

      router.push("/dashboard/products");
    },

    onError: () => {
      toast.error("Failed to update product");
    },
  });

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleStatusChange = (value: boolean) => {
    setForm((prev) => ({
      ...prev,
      isSold: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.description || !form.price || !form.category) {
      toast.error("Please fill all fields");
      return;
    }

    updateMutation.mutate();
  };

  return (
    <Form handleSubmit={handleSubmit}>
      {isPending && <Loading />}
      {isError && <ErrorMessage />}

      <Label htmlFor="name" text="Name" />
      <Input
        name="name"
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={handleFormChange}
      />

      <Label htmlFor="description" text="Description" />

      <Textarea
        name="description"
        value={form.description}
        onChange={handleFormChange}
      />

      <Label htmlFor="price" text="Price" />

      <Input
        name="price"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={handleFormChange}
      />

      <RadioProduct
        check1={form.isSold === true}
        onChange1={() => handleStatusChange(true)}
        check2={form.isSold === false}
        onChange2={() => handleStatusChange(false)}
      />

      <Label htmlFor="category" text="Category" />
      <Select value={form.category} onChange={handleFormChange}>
        <option value="">-- Select Category --</option>

        {categories?.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </Select>

      <Label htmlFor="image" text="Image (Optional)" />
      <InputUpload onChange={(e) => setImage(e.target.files?.[0] || null)} />
      {product?.image?.url && (
        <Image
          width={200}
          height={200}
          src={product.image.url}
          alt={product.name}
          className="img"
        />
      )}

      <Button text="Update Product" isPending={updateMutation.isPending} />
    </Form>
  );
};

export default Page;
