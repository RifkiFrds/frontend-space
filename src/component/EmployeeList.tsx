import {Flex, Modal, Space, Table, Tag} from 'antd';
import { employeeColumns } from './ColumnEmployeeList';
import api from '../api/api';
import { useEffect, useState } from 'react';
import SearchEmployeeInput from './SearchEmployeeInput';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { getEmployee } from '../api/employeeThunk';
import { setUser } from '../store/employeeSlice';
import DetailPage from './DetailPage';


const EmployeeList = () => {
  const [listData, setListData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [showModal, setShowModal] = useState(false);
const dispatch = useAppDispatch();

const selector = useAppSelector((state) => state.employee);


  const fetchData = async () => {
    dispatch(getEmployee());
    console.log('selector.users', selector.users);
    // setListData(selector.users);
  };

  const debouncer = (func: Function, delay: number) => {
    let timer: NodeJS.Timeout;
    return function (...args: any[]) {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };


  const filterBySearchText = (searchText: string) => {
    if (!searchText) {
      return selector.users;
    }

    
    const lowerCaseSearchText = searchText.toLowerCase();
    return selector.users.filter((user) => {
      const fullName = `${user.firstName} ${user.middleName ? `${user.middleName} ` : ''}${user.lastName}`.toLowerCase();
      return fullName.includes(lowerCaseSearchText);
    }
  )

  }
    

    useEffect(() => {
      fetchData();
    }, []);
  useEffect(() => {
    const filteredData = filterBySearchText(searchText);
    dispatch(setUser(filteredData));
  }, [searchText]);
const handleRowClick = (record: any) => {
    dispatch(setDetail(record));
    setShowModal(true);
  };

  return (
    <div className="flex flex-col w-full p-4">
      <div>Employee List</div>
      <SearchEmployeeInput text={searchText} setText={setSearchText} />
      <Table columns={employeeColumns} dataSource={selector.users} />
      {showModal && (
        <Modal
        
        
          title="Employee Details"
          onCancel={() => dispatch(setUser(null))}
          footer={null}
        >
          <DetailPage data={selector.user} /> 
      </Modal>)}
    </div>
  );
};

export default EmployeeList;
function setDetail(record: any): any {
  throw new Error('Function not implemented.');
}

