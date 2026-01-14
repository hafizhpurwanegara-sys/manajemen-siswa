'use client';

import { useParams } from "next/navigation";

export default function HomePage() {
  const { id } =useParams();
  return(
    <>
      <h1>Welcome To Home {id}</h1>
      <h2>This Is Subheading</h2>
    </>
  );
}