import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchFromEcwid } from "../../../utils/api";
import type { ProductDetails } from "../../../Types";


const usePageData = () => {
  const { productId } = useParams();
  const [productDetails, setProductDetails] = useState<ProductDetails | null>(null);
  const [isProductLoading, setProductLoading] = useState(true);

  useEffect(() => {
    fetchFromEcwid<ProductDetails>(`products/${productId}`)
      .then((result) => {
        setProductDetails(result);
      })
      .finally(() => setProductLoading(false));
  }, [productId]);

  return {
    productDetails,
    isProductLoading
  }
}

export default usePageData;