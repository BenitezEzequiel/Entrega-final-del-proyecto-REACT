import { useParams } from "react-router-dom";
import Products from "./Products";

export default function Category() {
  const { category } = useParams();
  return <Products categoryFilter={category || ""} />;
}
