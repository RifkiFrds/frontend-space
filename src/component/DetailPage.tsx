import React from "react";

const DetailPage = (data: any) => {
  return <div className="flex flex-col items-center justify-center h-screen">
    <h1>Detail Page</h1>
    <div>
        <p>First Name: {data.firstName}</p>
        <p>Middle Name: {data.middleName}</p>
        <p>Last Name: {data.lastName}</p>
        <p>Email: {data.email}</p>
        <p>Position: {data.position}</p>
        <p>Department: {data.department}</p>
        <p>Company: {data.company.name}</p>
        <img src={data.image} alt="Employee" />

    </div>
    
  </div>;
};

export default DetailPage;
