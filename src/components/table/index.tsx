import Modal from "../modal";


// interface TableProps {
//     data: Array<{
//         image: string
//         firstName: string
//         lastName: string
//         email: string
//         company: string
//     }>;
// }

const Table = ({ data }: any) => {
    return (
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
            <table className="w-full text-sm text-left rtl:text-right text-body">
                <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                    <tr>
                       {/* <Header dataHeader={data}/> */}
                       <th scope="col" className="px-6 py-3 font-medium">
                            Avatar
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Fullname
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Email
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Company
                        </th>
                        <th scope="col" className="px-6 py-3 font-medium">
                            Detail
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {/* {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="bg-neutral-primary border-b border-default">
                            {Object.values(row).map((value, cellIndex) => (
                                <td key={cellIndex} className="px-6 py-4">
                                    {value}
                                </td>
                            ))}
                        </tr>
                    ))} */}
                        
                    {data.users.map((e: any, i: any) => {
                        return (
                            <tr key={i} className="bg-neutral-primary border-b border-default">
                                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                    <img 
                                        className="w-12 h-12 rounded-full object-cover" 
                                        src={e.image} 
                                        alt="User profile"
                                    />
                                </th>
                                <td className="px-6 py-4">
                                    {e.firstName + " " + e.lastName}
                                </td>
                                <td className="px-6 py-4">
                                    {e.email}
                                </td>
                                <td className="px-6 py-4">
                                    {e.company.department}
                                </td>
                                <td>
                                    <Modal></Modal>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>

    )
}

export default Table;