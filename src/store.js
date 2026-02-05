import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Coupons } from "./Coupons";
import axios from "axios";
import apiurl from "./axios";
// --------- REGISTER THUNK ---------
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await apiurl.post("api/v1/products/register", formData);

      // ✅ Check if backend returned proper message
      if (!res.data || !res.data.message) {
        return rejectWithValue("Invalid response from server");
      }

      return res.data; // { message: "User registered successfully" }
    } catch (error) {
      console.error("Register error:", error.response?.data || error);

      // Always return a string for rejected action
      const message =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";

      return rejectWithValue(message);
    }
  }
);

// --------- REGISTER SLICE ---------
const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    message: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Pending → button shows loading
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })

      // Fulfilled → button stops loading & show message
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message || "Registered Successfully";
        state.error = null;
      })

      // Rejected → button stops loading & show error
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.message = null;

        // action.payload is string from rejectWithValue
        state.error = action.payload || action.error?.message || "Something went wrong";
      });
  },
});

// --------- LOGIN THUNK ---------
export const loginUser = createAsyncThunk(
  "login/loginUser",
  async (data, { rejectWithValue }) => {
    try {
      const response = await apiurl.post("api/v1/products/login", data);

      // ✅ Make sure backend returned proper object
      if (!response.data || typeof response.data.status === "undefined") {
        return rejectWithValue("Invalid response from server");
      }

      return response.data; 
      // expected shape: { status: true/false, message, user, token }
    } catch (err) {
      console.error("Login error:", err.response?.data || err);

      const message =
        err.response?.data?.message || err.message || "Login failed";
      return rejectWithValue(message);
    }
  }
);

// --------- LOGIN SLICE ---------
const loginSlice = createSlice({
  name: "login",
  initialState: {
    loading: false,
    user: null,
    token: localStorage.getItem("token") || null,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("token");

      
  // Clear cart
  localStorage.removeItem("cartItems");

    },
  },
  extraReducers: (builder) => {
    builder
      // Pending → button shows loading
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Fulfilled → button stops loading
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.status) {
          // ✅ Login success
          state.user = action.payload.user || null;
          state.token = action.payload.token || localStorage.getItem("token");

          // Save token to localStorage
          if (action.payload.token) {
            localStorage.setItem("token", action.payload.token);
          }

          state.error = null;
        } else {
          // ❌ Login failed on backend
          state.user = null;
          state.token = null;
          state.error = action.payload.message || "Invalid login";
        }
      })

      // Rejected → button stops loading & show error
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.token = null;

        state.error = action.payload || action.error?.message || "Login failed";
      });
  },
});

export const { logout } = loginSlice.actions;



// create the thunk to call the apis to load vegProducts
export const fetchVegProducts = createAsyncThunk(
  'veg/fetchVegItems',
  async () => {
    const response = await apiurl.get("api/v1/products/getVegItems");
    return response.data;
  }
);

// ================= VEG SLICE =================
let vegSlice = createSlice({
  name: "veg",
  initialState: {
    vegItems: [],
    loading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchVegProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.vegItems = action.payload;
      })
      .addCase(fetchVegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});



// ================= NON-VEG THUNK =================
// Fetch all non-veg products
export const fetchNonVegProducts = createAsyncThunk(
  "nonVeg/fetchNonVegProducts",
  async () => {
    const res = await apiurl.get("/api/v1/products/nonveg");
    return res.data; // assuming your API returns array of items
  }
);

// ================= NON-VEG SLICE =================
const nonVegSlice = createSlice({
  name: "nonVeg",
  initialState: {
    nonVegItems: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchNonVegProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNonVegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.nonVegItems = action.payload;
      })
      .addCase(fetchNonVegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});



// Fetch desert items
export const fetchDesertProducts = createAsyncThunk(
  "desert/fetchDesertProducts",
  async () => {
    const res = await apiurl.get("/api/v1/products/deserts");
    return res.data;
  }
);

const desertSlice = createSlice({
  name: "desert",
  initialState: { desertItems: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDesertProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDesertProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.desertItems = action.payload;
      })
      .addCase(fetchDesertProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});



//create the thunk to call the apis to place the order
export const placeOrder=createAsyncThunk(
            "orders/placeOrder",
            async(orderData) => {
              const res= await apiurl.post("api/v1/products/orders", orderData);

              return res.data;
            }
)

//---------------- ORDER SLICE ----------------
const orderSlice=createSlice({
     name:"orders",
     initialState:{
      loading:false,
      error:null,
      successmessage:null
     },
     reducers:{},
     extraReducers:(builder)=>{
      builder.addCase(placeOrder.pending,(state) => {state.loading=true})
            .addCase(placeOrder.fulfilled,(state,action) =>{state.successmessage=action.payload.message})
            .addCase(placeOrder.rejected,(state,action) =>{state.error=action.payload})
     }
})


// THUNK to fetch orders
export const fetchOrders = createAsyncThunk(
    "/getAllOrders",
    async () => {
        const res = await apiurl.get("api/v1/products/getAllOrders");
        return res.data.data;   // returning only array of orders
    }
);


const getOrderSlice = createSlice({
    name: "allOrders",
    initialState: {
        orders: [],
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder
        // pending
        .addCase(fetchOrders.pending, (state) => {
            state.loading = true;
        })
        // fulfilled
        .addCase(fetchOrders.fulfilled, (state, action) => {
            state.loading = false;
            state.orders = action.payload;
        })
        // rejected
        .addCase(fetchOrders.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
    }
});



// // ---------------- CART SLICE ----------------
// Load cart from localStorage if exists
const initialCart = JSON.parse(localStorage.getItem("cartItems")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCart,
  reducers: {
    addToCart: (state, action) => {
      const item = state.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cartItems", JSON.stringify(state));
    },

    removeFromCart: (state, action) => {
      const index = state.findIndex(i => i.id === action.payload.id);
      if (index !== -1) state.splice(index, 1);
      localStorage.setItem("cartItems", JSON.stringify(state));
    },

    incrementQuantity: (state, action) => {
      const item = state.find(i => i.id === action.payload.id);
      if (item) item.quantity += 1;
      localStorage.setItem("cartItems", JSON.stringify(state));
    },

    decrementQuantity: (state, action) => {
      const index = state.findIndex(i => i.id === action.payload.id);
      if (index !== -1) {
        if (state[index].quantity === 1) {
          state.splice(index, 1);
        } else {
          state[index].quantity -= 1;
        }
      }
      localStorage.setItem("cartItems", JSON.stringify(state));
    },

    clearCart: (state) => {
      state.length = 0;
      localStorage.removeItem("cartItems");
    },
  },

  extraReducers: (builder) => {
    builder.addCase(logout, (state, action) => {
      state.length = 0; // clear cart in Redux
      localStorage.removeItem("cartItems"); // clear localStorage
    });
  },
});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;
// ---------------- COUPON SLICE ----------------
let couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: "",
    discount: 0,
    applied: false,
    message: ""
  },

  reducers: {
  applyCoupon: (state, action) => {
  const { code, totalAmount } = action.payload;
  const enteredCode = code.toUpperCase();

  const coupon = Coupons[enteredCode];

  // Invalid coupon
  if (!coupon) {
    state.applied = false;
    state.discount = 0;
    state.code = "";
    state.message = "Invalid Coupon Code";
    return;
  }

  // ❗ CHECK BASED ON TOTAL AMOUNT
  if (totalAmount < coupon.minAmount) {
    state.applied = false;
    state.discount = 0;
    state.code = "";
    state.message = `Minimum order ₹${coupon.minAmount} required for ${enteredCode}`;
    return;
  }

  // ✅ SUCCESS
  state.code = enteredCode;
  state.discount = coupon.discount;
  state.applied = true;
  state.message = `Coupon ${enteredCode} applied! You saved ${coupon.discount}% 🎉`;
}

  }
});

export const { applyCoupon } = couponSlice.actions;



// ---------------- STORE ----------------
const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    coupon: couponSlice.reducer,
    veg:vegSlice.reducer,
    nonVeg:nonVegSlice.reducer,
    desert:desertSlice.reducer,
    orders:orderSlice.reducer,
    allOrders:getOrderSlice.reducer,
    auth:authSlice.reducer,
    login:loginSlice.reducer
  }
});

export default store;
