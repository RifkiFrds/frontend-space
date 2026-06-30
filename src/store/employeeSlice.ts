import {createSlice} from '@reduxjs/toolkit';

export interface User {
  id: number;
  firstName: string;
  middleName: string | undefined;
  lastName: string;
  email: string;
  position: string;
  department: string;
  image: string;
  company: {
    name: string;
  };
}

interface EmployeeState {
  user: User | null;
  users: User[];
  isEmployeeenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  user: null,
  users: [],
  isEmployeeenticated: false,
  loading: false,
  error: null,
};

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setUser(state, action) {
      state.users = action.payload;
      state.isEmployeeenticated = true;
      state.loading = false;
      state.error = null;
    },
    setDetail(state) {
      state.user = state.user
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {setLoading, setUser, setError} = employeeSlice.actions;

export default employeeSlice.reducer;
