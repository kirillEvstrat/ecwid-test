import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchFromEcwid } from "../../../utils/api";
import type { CategoriesResponse, CategoryRequestParams, ProductsRequestParams, ProductsResponse, Category } from "../../../Types";


const usePageData = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState<ProductsResponse | null>(null);
  const [categories, setCategories] = useState<CategoriesResponse | null>(null);
  const [isCategoryLoading, setCategoryLoading] = useState(false);
  const [isProductLoading, setProductLoading] = useState(false);

  const currentLevelCategories = useMemo<Category[]>(() => 
    categories?.items.filter(cat => categoryId ? cat.parentId === Number(categoryId) : !cat.parentId) ?? [],
  [categories, categoryId]);

  const currentCategory = useMemo<Category | undefined>(() => 
    categoryId ? categories?.items.find(cat => cat.id === Number(categoryId)) : undefined,
  [categories, categoryId]);
    
  useEffect(() => {
    setProductLoading(true);
    const queryParams = categoryId ? { category: categoryId } : {};
    fetchFromEcwid<ProductsResponse, Partial<ProductsRequestParams>>('products', queryParams)
      .then((result) => {
        setProducts(result);
      })
      .finally(() => setProductLoading(false));
  }, [categoryId]);

  useEffect(() => {
    // Here I assume that category list is comparably small and can be fetched entirely and managed on FE side
    // Iteration over categy list would be fater that HTTP round tree for requesting subcategories on each category render,
    // plus I didn't find exact API schema for fething a certain level of categories
    // In real life decision depends on API capabilities and data size
    setCategoryLoading(true);
    fetchFromEcwid<CategoriesResponse, Partial<CategoryRequestParams>>('categories', {withSubcategories: true})
      .then((result) => {
        setCategories(result);
      })
      .finally(() => setCategoryLoading(false));
  }, []);

  return {
    products,
    categories,
    isCategoryLoading,
    isProductLoading,
    currentLevelCategories,
    currentCategory
  }
}

export default usePageData;