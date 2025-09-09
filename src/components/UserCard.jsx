import React from "react";

export default function UserCard({ user }) {
  return (
    <div className="card">
      <h2 className="text-xl font-semibold">{user.name}</h2>
      <p>{user.email}</p>

      <div className="mt-5 text-sm  space-y-1">
        <p> {user.address.city}, {user.address.street}</p>
        <p> {user.phone}</p>
        <p> {user.website}</p>
        <p className="font-medium"> {user.company.name}</p>
      </div>

      <button className="btn mt-4">more details</button>
    </div>
  );
}
