import { useEffect } from "react";

export const Warmup = () => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const fetchData = async () => {
    const response = await fetch(`${apiUrl}/warmup`); // get request
    const data = await response.json();
    console.log(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Welcome to warmup</h1>
      <h2>Display the message on the page</h2>
      {/* here */}
    </>
  );
};
