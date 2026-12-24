const dir = "/images/projects/products";

export const categories = ["All", "Labubu", "Hirono", "Smiski", "Accessories"] as const;
export type Category = (typeof categories)[number];

export type Product = {
  name: string;
  price: string;
  category: Exclude<Category, "All">;
  image: string;
  link: string;
};

export const products: Product[] = [
  { name: "Crochet Hirono Bucket Hat", price: "Rp26.080 - Rp35.800", category: "Hirono", image: `${dir}/Crochet Hirono Bucket Hat.jpeg`, link: "https://s.shopee.co.id/BEuCTamfe" },
  { name: "Crochet Hirono Hats", price: "Rp. 27.200 - Rp. 38.100", category: "Hirono", image: `${dir}/Crochet hirono hats.jpeg`, link: "https://s.shopee.co.id/4VNtMNzqPb" },
  { name: "Crochet Labubu Alien", price: "Rp. 81.550", category: "Labubu", image: `${dir}/Crochet Labubu Alien Costume.jpeg`, link: "https://s.shopee.co.id/AA2G6v1m1y" },
  { name: "Crochet Labubu Red Dress", price: "Rp. 103.400", category: "Labubu", image: `${dir}/Crochet Labubu Red Dress.jpeg`, link: "https://s.shopee.co.id/4q0jlHvqEb" },
  { name: "Crochet Mini Monster Pouch", price: "Rp. 27.200", category: "Accessories", image: `${dir}/Crochet Mino Monster Pouch.jpeg`, link: "https://s.shopee.co.id/50K9xg62i7" },
  { name: "Crochet Pudding Keychain", price: "Rp. 16.400", category: "Accessories", image: `${dir}/Crochet Pudding Keychain.jpeg`, link: "https://s.shopee.co.id/50K9xUxHqz" },
  { name: "Crochet Rose Headband", price: "Rp. 27.200", category: "Accessories", image: `${dir}/Crochet rose headband.jpeg`, link: "https://s.shopee.co.id/5Kx0MA7f58" },
  { name: "Crochet Smiski Hat", price: "Rp. 16.400", category: "Smiski", image: `${dir}/Crochet Smiski Hat.jpeg`, link: "https://s.shopee.co.id/5Ada9Udecb" },
  { name: "Crochet Labubu Cape", price: "Rp. 54.500", category: "Labubu", image: `${dir}/Labubu Cape.jpeg`, link: "https://s.shopee.co.id/9KT9KX63Fv" },
];
