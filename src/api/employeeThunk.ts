import { setError, setLoading, setUser } from "../store/employeeSlice";
import type { AppDispatch } from "../store/store";
import { getEmployeeList } from "./employeeApi";

export const getEmployee = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const me = await getEmployeeList();



    dispatch(setUser(me));
  } catch (err: any) {
    dispatch(setError(err.response?.data?.message ?? 'Login failed'));
  }
};
