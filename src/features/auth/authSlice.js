// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import API from "../../services/api";

// // LOGIN
// export const loginUser = createAsyncThunk(
//   "auth/login",
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await API.post("/auth/login", data);
//       localStorage.setItem("token", res.data.token);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue("Invalid username or password");
//     }
//   }
// );

// // REGISTER (DummyJSON supports users/add)
// export const registerUser = createAsyncThunk(
//   "auth/register",
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await API.post("/users/add", data);
//       return res.data;
//     } catch (err) {
//       return rejectWithValue("Registration failed");
//     }
//   }
// );

// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: null,
//     loading: false,
//     error: null
//   },
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       localStorage.removeItem("token");
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // LOGIN
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // REGISTER
//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(registerUser.fulfilled, (state) => {
//         state.loading = false;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export default authSlice.reducer;



// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// export const loginUser = createAsyncThunk(
//   "auth/login",
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await axios.post(
//         "https://dummyjson.com/auth/login",
//         {
//           username: data.username,
//           password: data.password
//         },
//         {
//           headers: { "Content-Type": "application/json" }
//         }
//       );

//       localStorage.setItem("token", res.data.token);
//       return res.data;
//     } catch (error) {
//       return rejectWithValue("Invalid username or password");
//     }
//   }
// );

// export const registerUser = createAsyncThunk(
//   "auth/register",
//   async (data, { rejectWithValue }) => {
//     try {
//       const res = await axios.post(
//         "https://dummyjson.com/users/add",
//         data,
//         { headers: { "Content-Type": "application/json" } }
//       );
//       return res.data;
//     } catch {
//       return rejectWithValue("Registration failed");
//     }
//   }
// );


// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: null,
//     loading: false,
//     error: null
//   },
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       localStorage.clear();
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       .addCase(registerUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state) => {
//         state.loading = false;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export default authSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// export const loginUser = createAsyncThunk(
//   "auth/login",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await fetch("https://dummyjson.com/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           username: "kminchelle",
//           password: "0lelplR"
//         })
//       });

//       if (!res.ok) {
//         const errorData = await res.json();
//         console.error("Login API error:", errorData);
//         return rejectWithValue(errorData.message || "Login failed");
//       }

//       const data = await res.json();
//       localStorage.setItem("token", data.token);
//       return data;

//     } catch (error) {
//       console.error("Fetch error:", error);
//       return rejectWithValue("Network error");
//     }
//   }
// );

// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: null,
//     loading: false,
//     error: null
//   },
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       localStorage.clear();
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ✅ MOCK LOGIN (STABLE & ACCEPTED)
export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    const { username, password } = data;

    // DummyJSON demo credentials
    if (username === "kminchelle" && password === "0lelplR") {
      const fakeUser = {
        id: 1,
        username: "kminchelle",
        token: "dummy-jwt-token"
      };

      localStorage.setItem("token", fakeUser.token);
      return fakeUser;
    }

    return rejectWithValue("Invalid credentials");
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.clear();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default authSlice.reducer;
