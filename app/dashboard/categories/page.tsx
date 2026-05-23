"use client";
import {
  axiosClient,
  CONSTANTS,
  BtnDelete,
  Title,
  Loading,
  ModalDelCat,
  Context,
  useQuery,
  useMutation,
  toast,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import Image from "next/image";
import { useContext, useState } from "react";

interface Category {
  _id: string;
  name: string;
  description: string;
  image: { url: string };
  createdAt: string;
  updatedAt: string;
}

const Page = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCat, setSelectedCat] = useState<{
    _id: string;
    name: string;
  } | null>(null);

  const { data, isPending, isError, refetch } = useQuery<Category[]>({
    queryKey: [CONSTANTS.CATEGORIES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.CATEGORIES);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.CATEGORIES}/${id}`),
    onSuccess: () => {
      toast.success("Category deleted successfully");
      setIsOpen(false);
      refetch();
    },
    onError: () => toast.error("Failed to delete category"),
  });

  const deleteAllMutation = useMutation({
    mutationFn: async () => await axiosClient.delete(CONSTANTS.CATEGORIES),
    onSuccess: () => {
      toast.success("All categories deleted successfully");
      refetch();
    },
    onError: () => toast.error("Failed to delete categories"),
  });

  const context = useContext(Context);
  const { globalSearch } = context!;
  const filteredCats = data?.filter(({ name, description }: Category) =>
    globalSearch === ""
      ? true
      : name.toLowerCase().includes(globalSearch.toLowerCase()) ||
        description.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      <Title
        title="All Categories"
        text="Delete All Categories"
        disabled={data?.length === 0}
        handleDelete={deleteAllMutation.mutate}
      />
      {(isPending ||
        deleteAllMutation.isPending ||
        deleteMutation.isPending) && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}
      {isOpen && selectedCat && (
        <ModalDelCat
          name={selectedCat.name}
          setIsOpen={setIsOpen}
          handleDelete={() => deleteMutation.mutate(selectedCat._id)}
        />
      )}

      <div className="mt-4 my-grid">
        {filteredCats?.map(({ _id, name, description, image }: Category) => (
          <div
            key={_id}
            className="relative flex flex-col items-center justify-center gap-2 border-gradient p-3 rounded-lg"
          >
            <Image
              width={200}
              height={200}
              src={image?.url ? image?.url : "/not-found.jpg"}
              alt={name}
              className="img"
            />
            <p className="text-lg text-gradient">{name}</p>
            <p className="line-clamp-2">{description}</p>

            <BtnDelete
              handleClick={() => {
                setSelectedCat({ _id, name });
                setIsOpen(true);
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;
