"use client";
import {
  axiosClient,
  ErrorMessage,
  CONSTANTS,
  Footer,
  Loading,
  Navbar,
  NotFoundMessage,
  useQuery,
} from "@/app/exports";
import Image from "next/image";

interface ProductProps {
  _id: string;
  name: string;
  description: string;
  price: number;
  isSold: boolean;
  image: { url: string };
  category: {
    name: string;
  };
}

const Page = () => {
  const { data, isPending, isError } = useQuery<ProductProps[]>({
    queryKey: [CONSTANTS.PRODUCTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.PRODUCTS);
      return data;
    },
  });

  return (
    <>
      {isPending && <Loading />}
      {isError && <ErrorMessage />}
      {data?.length === 0 && <NotFoundMessage />}

      <Navbar />
      <section className="min-h-[calc(100vh-123px)] container mx-auto grid place-content-center">
        <div className="container mx-auto mt-4 my-grid">
          {data?.map((product: ProductProps) => (
            <div
              key={product._id}
              className="border-gradient relative space-y-3 p-4 rounded-md scale-in"
            >
              <p className="absolute bottom-0 right-0 text-white mb-0 bg-gradient rounded-md p-1">
                {product.isSold ? "Available" : "Sold"}
              </p>
              <p>Name: {product.name}</p>
              <p className="line-clamp-1">
                Description:
                {product.description}
              </p>
              <div className="flex justify-center items-center">
                <Image
                  width={200}
                  height={200}
                  src={
                    product.image?.url ? product.image?.url : "/not-found.jpg"
                  }
                  alt={product.name ? product.name : "product"}
                  className="img"
                />
              </div>
              <p>
                Category:
                {product.category?.name}
              </p>
              <p>Price: {product.price}$</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Page;
