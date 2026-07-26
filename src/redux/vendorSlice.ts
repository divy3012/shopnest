import { IProduct } from "@/models/product.model";
import { IUser } from "@/models/user.model";
import { createSlice } from "@reduxjs/toolkit";

interface IUserData {
  allVendorData: IUser[];
  allProductsData: IProduct[];
}

const initialState: IUserData = {
  allVendorData: [],
  allProductsData: [],
};

const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {
    setAllVendorData: (state, action) => {
      state.allVendorData = action.payload;
    },
    setAllProductsData: (state, action) => {
      state.allProductsData = action.payload;
    },
  },
});

export const { setAllVendorData, setAllProductsData } = vendorSlice.actions;
export default vendorSlice.reducer;
