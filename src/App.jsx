import React from "react";
import useGetData from "./hooks/useGetData";
import UserCard from "./components/UserCard";

function App() {
  const { error, data, loading } = useGetData();

  if (loading) {
    return <div className="text-center py-10 text-lg text-red-900 mb-8">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">error: {error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <h1 className="text-3xl mb-8 text-center font-bold">users</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data &&
          data.map((user) => <UserCard key={user.id} user={user} />)}
      </div>
    </div>
  );
}

export default App;
