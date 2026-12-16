export async function getMenu() {
  console.log("Fetching menu items...");

  const res = await fetch("http://127.0.0.1:3000/menu.json");
  const menu = await res.json();
  return menu;
}
