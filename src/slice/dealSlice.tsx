import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  productList: [] as any[],
  addCartToProduct: [] as any[],
  productQuantities: {} as Record<string, number>,
  orders: [] as any[],
};

const dealSlice = createSlice({
  name: "deal",
  initialState,
  reducers: {
    setProductList(state, action) {
      state.productList = action?.payload
    },
    updateProductQuantity(state, action) {
      const { productId, type } = action?.payload || {};
      if (productId === undefined || productId === null) {
        return;
      }
      if (!state.productQuantities) {
        state.productQuantities = {};
      }

      const key = String(productId);
      const currentQuantity = state.productQuantities[key] || 1;
      let updatedQuantity = currentQuantity;

      if (type === "plus") {
        updatedQuantity = currentQuantity + 1;
        state.productQuantities[key] = updatedQuantity;
      } else if (type === "minus") {
        updatedQuantity = Math.max(1, currentQuantity - 1);
        state.productQuantities[key] = updatedQuantity;
      }

      const cartProductIndex = state.addCartToProduct.findIndex((item: any) => item?.id === productId);
      if (cartProductIndex >= 0) {
        state.addCartToProduct[cartProductIndex] = {
          ...state.addCartToProduct[cartProductIndex],
          quantity: updatedQuantity,
        };
      }
    },
    setAddCartProduct(state, action) {
      const product = action?.payload;
      const productId = product?.id;
      if (productId === undefined || productId === null) {
        return;
      }
      if (!state.productQuantities) {
        state.productQuantities = {};
      }
      if (!state.addCartToProduct) {
        state.addCartToProduct = [];
      }

      const key = String(productId);
      const quantity = state.productQuantities[key] || 1;
      const productWithQuantity = {
        ...product,
        quantity,
      };

      const existingProductIndex = state.addCartToProduct.findIndex((item: any) => item?.id === productId);

      if(existingProductIndex >= 0) {
        state.addCartToProduct[existingProductIndex] = productWithQuantity;
      }
      else {
        state.addCartToProduct.push(productWithQuantity);
      }
    },
    removeFromCart(state, action) {
      const productId = action?.payload;
      state.addCartToProduct = state.addCartToProduct.filter((item: any) => item?.id !== productId);
    },
    placeOrder(state, action) {
      const order = action?.payload;
      if (!order) {
        return;
      }
      if (!state.orders) {
        state.orders = [];
      }
      state.orders.unshift(order);
      state.addCartToProduct = [];
      state.productQuantities = {};
    },
  },
});

export const {
  setProductList,
  updateProductQuantity,
  setAddCartProduct,
  removeFromCart,
  placeOrder,
} = dealSlice.actions;
export default dealSlice.reducer;
