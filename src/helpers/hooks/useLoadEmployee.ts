
export async function productLoader() {
  const response = await fetch(`https://dummyjson.com/users`);
  
  if (!response.ok) {
    throw new Response("Product Not Found", { status: 404 });
  }
  
  return response.json(); // Automatically unpacked by React Router
}
