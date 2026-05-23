"use client";
import {
  axiosClient,
  CONSTANTS,
  Context,
  Title,
  ProductsCats,
  toast,
  useQuery,
  useMutation,
  Loading,
  ModalInfoProduct,
  ErrorMessage,
  NotFoundMessage,
} from "@/app/exports";
import { Info } from "lucide-react";
import Image from "next/image";
import { useContext, useState } from "react";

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

const Page = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductProps | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data, isPending, isError, refetch } = useQuery<ProductProps[]>({
    queryKey: [CONSTANTS.PRODUCTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.PRODUCTS);
      return data;
    },
  });

  const deleteAllMutation = useMutation({
    mutationFn: async () => await axiosClient.delete(CONSTANTS.PRODUCTS),
    onSuccess: () => {
      toast.success("All products deleted successfully");
      refetch();
    },
    onError: () => toast.error("Error deleting products"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.PRODUCTS}/${id}`),
    onSuccess: () => {
      toast.success("Product deleted successfully");
      refetch();
    },
    onError: () => toast.error("Error deleting product"),
  });

  const context = useContext(Context);
  const { globalSearch } = context!;
  const filteredProducts = data?.filter((item) => {
    const matchesSearch =
      globalSearch === ""
        ? true
        : item.name.toLowerCase().includes(globalSearch.toLowerCase());

    const matchesCategory =
      selectedCategory === "all"
        ? true
        : item.category?._id === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Title
        title="All Products"
        text="Delete All Products"
        disabled={data?.length === 0}
        handleDelete={() => deleteAllMutation.mutate()}
      />
      {(isPending ||
        deleteAllMutation.isPending ||
        deleteMutation.isPending) && <Loading />}
      {isError && <ErrorMessage />}
      <ProductsCats
        {...{ setSelectedCategory, selectedCategory, products: data || [] }}
      />
      {data?.length === 0 && <NotFoundMessage />}
      {isOpen && selectedProduct && (
        <ModalInfoProduct
          product={selectedProduct}
          setIsOpen={setIsOpen}
          handleDelete={() => {
            setIsOpen(false);
            deleteMutation.mutate(selectedProduct._id);
          }}
        />
      )}

      <div className="mt-4 my-grid">
        {filteredProducts?.map((product: ProductProps) => (
          <div
            key={product._id}
            className="relative border-gradient space-y-3 p-4 rounded-md scale-in"
          >
            <Info
              className="absolute -top-2 -right-2 cursor-pointer"
              size={25}
              onClick={() => {
                setSelectedProduct(product);
                setIsOpen(true);
              }}
            />
            <p className="line-clamp-1">
              Name:
              <span className="ms-1 text-gradient">{product.name}</span>
            </p>
            <p>
              Price:
              <span className="ms-1 text-gradient">{product.price}$</span>
            </p>
            <div className="flex justify-center">
              <Image
                width={200}
                height={200}
                src={product.image?.url ? product.image?.url : "/not-found.jpg"}
                alt={product.name}
                className="img"
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;
