import Cookies from "universal-cookie";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Link from "next/link";

export { default as AppWrapper } from "@/app/_components/AppWrapper";
export { axiosClient } from "@/app/_components/axiosClient";
export { default as BtnDelete } from "@/app/_components/BtnDelete";
export { default as BtnRemove } from "@/app/_components/BtnRemove";
export { default as Button } from "@/app/_components/Button";
export { default as BtnCancel } from "@/app/_components/BtnCancel";
export { Context } from "@/app/_components/Context";
export { default as ErrorMessage } from "@/app/_components/ErrorMessage";
export { default as Footer } from "@/app/_components/Footer";
export { default as Form } from "@/app/_components/Form";
export { default as Hero } from "@/app/_components/Hero";
export { default as Input } from "@/app/_components/Input";
export { default as InputUpload } from "@/app/_components/InputUpload";
export { default as Label } from "@/app/_components/Label";
export { default as LayoutSign } from "@/app/_components/LayoutSign";
export { default as Loading } from "@/app/_components/Loading";
export { default as ModalDelAll } from "@/app/_components/ModalDelAll";
export { default as ModalDelCat } from "@/app/_components/ModalDelCat";
export { default as ModalDelUser } from "@/app/_components/ModalDelUser";
export { default as ModalInfoProduct } from "@/app/_components/ModalInfoProduct";
export { default as ModalLayout } from "@/app/_components/ModalLayout";
export { default as ModalOrder } from "@/app/_components/ModalOrder";
export { default as Navbar } from "@/app/_components/Navbar";
export { default as NavDash } from "@/app/_components/NavDash";
export { default as NotFoundMessage } from "@/app/_components/NotFoundMessage";
export { default as ProductsCats } from "@/app/_components/ProductsCats";
export { default as RadioOrder } from "@/app/_components/RadioOrder";
export { default as RadioProduct } from "@/app/_components/RadioProduct";
export { default as Select } from "@/app/_components/Select";
export { default as Textarea } from "@/app/_components/Textarea";
export { default as ThemeSwitcher } from "@/app/_components/ThemeSwitcher";
export { default as Title } from "@/app/_components/Title";

const COOKIES = new Cookies();
const CONSTANTS = {
  REGISTER: "register",
  LOGIN: "login",
  PRODUCTS: "products",
  ORDERS: "orders",
  CATEGORIES: "categories",
  USERS: "users",
  STORE_DETAILS: "store-details",
};

export {
  COOKIES,
  CONSTANTS,
  toast,
  useQuery,
  useMutation,
  useQueryClient,
  Link,
};
