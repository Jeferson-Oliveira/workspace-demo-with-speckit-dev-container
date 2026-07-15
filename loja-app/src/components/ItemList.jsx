import ItemCard from './ItemCard';

export default function ItemList({ items }) {
  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          name={item.name}
          price={item.price}
          image={item.image}
        />
      ))}
    </div>
  );
}
