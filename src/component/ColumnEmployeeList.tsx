
import type { JSX } from 'react/jsx-runtime';
import { Avatar }from 'antd';
type Employee = {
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
};


const handleFullName = (record: Employee) => {
    const { firstName, middleName, lastName } = record;
    return `${firstName} ${middleName ? `${middleName} ` : ''}  ${lastName}`;
}

const handleAvatar = (record: Employee) => {
    return <Avatar src={record.image} />;
}
interface Column {
    title: string;
    dataIndex: string;
    key: string;
    render?: (text: any, record: Employee) => JSX.Element | string;
}

export const employeeColumns : Column[] = [
{title: 'Avatar', dataIndex: 'avatar',
    key: 'avatar', render: (_: any, record: Employee) => (
        handleAvatar(record)
    )},
{title: 'Name', dataIndex: 'name', key: 'name',
    render: (_: any, record: Employee) => (
        handleFullName(record)
    )
},
  {title: 'Email', dataIndex: 'email', key: 'email'},
  {title: 'Company', dataIndex: 'company', key: 'company',
    render: (_: any, record: Employee) => (
        record.company.name
    )
  },
];