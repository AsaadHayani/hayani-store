"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import {
  CONSTANTS,
  axiosClient,
  Label,
  Loading,
  Input,
  Form,
  Button,
  InputUpload,
  Select,
  Textarea,
  useQueryClient,
  useQuery,
  useMutation,
  toast,
  RadioProduct,
} from "@/app/exports";
import { useRouter } from "next/navigation";

interface CategoryProps {
  _id: string;
  name: string;
}

interface ProductFormProps {
  name: string;
  description: string;
  price: string;
  isSold: boolean | null;
  category: string;
}

const Page = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [form, setForm] = useState<ProductFormProps>({
    name: "",
    description: "",
    price: "",
    isSold: null,
    category: "",
  });
  const [image, setImage] = useState<File | null>(null);

  const { data, isPending } = useQuery<CategoryProps[]>({
    queryKey: [CONSTANTS.CATEGORIES],
    queryFn: async (): Promise<CategoryProps[]> => {
      const { data } = await axiosClient.get(CONSTANTS.CATEGORIES);
      return data;
    },
  });

  const mutation = useMutation<any, unknown, FormData>({
    mutationFn: async (formData: FormData) => {
      const { data } = await axiosClient.post(CONSTANTS.PRODUCTS, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    },
    onSuccess: () => {
      toast.success("Product added successfully");

      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.PRODUCTS],
      });

      setForm({
        name: "",
        description: "",
        price: "",
        isSold: false,
        category: "",
      });

      setImage(null);

      router.push("/dashboard/products");
    },
    onError: () => toast.error("Failed to add product"),
  });

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleStatusChange = (value: boolean) => {
    setForm((prev) => ({
      ...prev,
      isSold: value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setImage(e.target.files[0]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.description ||
      !form.price ||
      form.isSold === null ||
      !form.category
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    if (image) formData.append("image", image);

    mutation.mutate(formData);
  };

  return (
    <>
      {isPending && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label htmlFor="name" text="Name" />
        <Input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleFormChange}
        />
        <Label htmlFor="description" text="Description" />
        <Textarea value={form.description} onChange={handleFormChange} />
        <Label htmlFor="price" text="Price" />
        <Input
          type="number"
          name="price"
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
          <option value="">Select a category</option>
          {data?.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </Select>
        <Label htmlFor="image" text="Image (Optional)" />
        <InputUpload onChange={handleImageChange} />
        <Button text="Add Product" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
