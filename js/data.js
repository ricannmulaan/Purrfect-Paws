const products = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Cat Product ${i + 1}`,
  price: 200 + i * 100,
  image: `https://placekitten.com/30${i}/300`,
  description: 'High-quality cat accessory'
}));

const cats = Array.from({ length: 10 }, (_, i) => ({
  name: `Cat ${i + 1}`,
  age: `${i + 1} year(s)`,
  image: `https://placekitten.com/31${i}/300`
}));
