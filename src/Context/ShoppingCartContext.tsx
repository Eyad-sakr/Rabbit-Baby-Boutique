  import { createContext, useEffect} from "react";
  import { useReducer } from "react";
  import { DummyDatatypes } from "../data/Products";
  export type CartItem = DummyDatatypes & {Quantitynum :number}
  type AddItemAction ={
    type: 'Add_Item',
    payload:DummyDatatypes;
  }
  type idAction  ={
    type: 'Remove_Item'|"increment_Quantity"|'Decrement_Quantity';
    payload: number;
  }
  type Actions = AddItemAction | idAction
   export const CartReducer = (state : CartItem[],action : Actions)=>{
    
     
    switch(action.type) {
      case 'Add_Item':
      if (state.some((item) => item.id === action.payload.id)) {
            return state.map((item) =>
                item.id === action.payload.id
                    ? { ...item, Quantitynum: item.Quantitynum + 1 }
                    : item
            );
        }
    
        return [...state, { ...action.payload, Quantitynum: 1 }];
      case 'Remove_Item':
          return state.filter((item) => item.id !== action.payload);
      case "increment_Quantity":
          return state.map((Item)=>Item.id===action.payload ?{ ...Item, Quantitynum: Item.Quantitynum + 1 }:Item);
      case 'Decrement_Quantity':
          return state.map((Item)=>Item.id===action.payload && Item.Quantitynum > 1 ? { ...Item, Quantitynum: Item.Quantitynum - 1 } : Item);
      default:
        return state;
    } 


    }
    
    
   type ShoppingCartContexttype = {
     cartItems: CartItem[];
     dispatch:React.Dispatch<Actions>;
   }

  export  const ShoppingCartContext= createContext<ShoppingCartContexttype >({ cartItems:[], dispatch: () => {} });
  const getInitialCart = () => {
    try {
      const data = localStorage.getItem("CartItems");
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.log("Invalid localStorage data:", error);
      return [];
    }
  };

  const initialCartItem = getInitialCart();


  const ShoppingCartProvider  = ({ children }:{children : React.ReactNode}) => {
    const [cartItems, dispatch] = useReducer(CartReducer,initialCartItem);

    useEffect(() => {
      localStorage.setItem("CartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    return (
      <ShoppingCartContext.Provider value={{ cartItems, dispatch }}>
        {children}
      </ShoppingCartContext.Provider>
    );
  };

  export default ShoppingCartProvider ;