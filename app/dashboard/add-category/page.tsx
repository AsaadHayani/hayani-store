"use client";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Input,
  InputUpload,
  Textarea,
  toast,
  useQueryClient,
  useMutation,
  Form,
  Label,
} from "@/app/exports";
import { useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";

const Page = () => {
  const [form, setForm] = useState<{ name: string; description: string }>({
    name: "",
    description: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setImage(e.target.files[0]);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData: FormData) => {
      return await axiosClient.post(CONSTANTS.CATEGORIES, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    },
    onSuccess: () => {
      toast.success("Category added successfully");

      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.CATEGORIES],
      });

      router.push("/dashboard/categories");

      setForm({ name: "", description: "" });
      setImage(null);
    },
    onError: () => toast.error("Failed to add category"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    if (image) formData.append("image", image);

    mutate(formData);
  };

  return (
    <>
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
        <Textarea
          name="description"
          value={form.description}
          onChange={handleFormChange}
        />

        <Label htmlFor="image" text="Image (Optional)" />
        <InputUpload onChange={handleImageChange} />

        <Button text="Add Category" isPending={isPending} />
      </Form>
    </>
  );
};

export default Page;
