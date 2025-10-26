import React from 'react'
import ListView from './components/listView'
import Form from './components/form'

const Page = () => {

  return (
    <div className="flex md:flex-row flex-col gap-4 justify-around p-4">
      <Form  />
      <ListView  />
    </div>
  );
};

export default Page;
