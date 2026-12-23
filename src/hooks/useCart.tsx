import { useContext, useCallback, useMemo } from "react";
import { ShoppingCartContext } from "../Context/ShoppingCartContext";
import { DummyDatatypes } from "../data/Products";
import { CartItem } from "../Context/ShoppingCartContext";


export const useCart = ():{
  cartItems: CartItem[];
  addItem: (product: DummyDatatypes) => void;
  removeItem: (id: number) => void;
  incrementQuantity: (id: number) => void;
  decrementQuantity: (id: number) => void;
  totalPrice: number;
  totalItems: number;
} => {
  const context = useContext(ShoppingCartContext);
  if (!context) throw new Error("useCart must be used within ShoppingCartProvider");
  
  const { cartItems, dispatch } = context;

  const addItem = useCallback((product : DummyDatatypes) => {
    console.log('productadd',product)
    dispatch({ type: "Add_Item", payload: product });
  }, [dispatch]);

  const removeItem = useCallback((id :number) => {
    dispatch({ type: "Remove_Item", payload: id });
  }, [dispatch]);

  const incrementQuantity = useCallback((id :number) => {
    dispatch({ type: "increment_Quantity", payload: id });
  }, [dispatch]);

  const decrementQuantity = useCallback((id:number) => {
    dispatch({ type: "Decrement_Quantity", payload: id });
  }, [dispatch]);

  const totalPrice = useMemo(() =>
    cartItems.reduce((acc, item) => acc + item.price * item.Quantitynum, 0),
  [cartItems]);

  const totalItems = useMemo(() =>
    cartItems.reduce((acc, item) => acc + item.Quantitynum, 0),
  [cartItems]);

  return { 
    cartItems, 
    addItem, 
    removeItem, 
    incrementQuantity, 
    decrementQuantity,
    totalPrice,
    totalItems
  };
};