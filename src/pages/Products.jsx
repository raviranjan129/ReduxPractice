import { getProducts } from '@/apis/productsapi';

import { useQuery } from '@tanstack/react-query';
import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Nav from '@/components/Nav';
import { addToCart } from '@/features/Cartslice';
import { useDispatch } from 'react-redux';


const Products = () => {
  const dispatch = useDispatch();

  const { data: products, isLoading, isError, error } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  if (isLoading) return <p>Loading Products....</p>;
  if (isError) return <p>{error.message}</p>;

  return (
    <>
      <Nav />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {products.map((product) => (
          <Card key={product.id} className="w-full max-w-sm m-4">
            <CardHeader>
              <img
                src={product.image}
                alt={product.title}
                className="h-48 w-full object-contain"
              />
            </CardHeader>

            <CardContent className="space-y-1">
              <CardTitle>{product.title}</CardTitle>
              <p>${product.price}</p>

              <Button onClick={() => dispatch(addToCart(product))}>
                Add To Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};


export default Products;