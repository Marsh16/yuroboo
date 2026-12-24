"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, products, type Category } from "@/products";

export function Catalog() {
  const [selected, setSelected] = useState<Category>("All");
  const visible = products.filter((p) => selected === "All" || p.category === selected);

  return (
    <>
      <div className="filter-buttons">
        {categories.map((category) => (
          <button key={category} aria-pressed={category === selected} onClick={() => setSelected(category)}>
            {category}
          </button>
        ))}
      </div>
      <select
        className="filter-select"
        aria-label="Category"
        value={selected}
        onChange={(e) => setSelected(e.target.value as Category)}
      >
        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>

      <div className="products">
        {visible.map((product) => (
          <a key={product.link} className="product" href={product.link} target="_blank" rel="noreferrer">
            <Image src={product.image} width={500} height={500} sizes="(max-width: 900px) 90vw, 320px" alt={product.name} />
            <p>{product.name}</p>
            <h2>{product.price}</h2>
          </a>
        ))}
      </div>
    </>
  );
}
