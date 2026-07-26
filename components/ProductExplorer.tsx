"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { categories, products } from "@/data/store";
import { AtlasImage } from "./AtlasImage";
import { CartIcon, CheckIcon, SearchIcon } from "./Icons";
import { useCart } from "./CartProvider";

export function ProductExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const deferredQuery = useDeferredValue(query);
  const cart = useCart();

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      const queryMatch = !needle || product.name.toLowerCase().includes(needle);
      return categoryMatch && queryMatch;
    });
  }, [category, deferredQuery]);

  return (
    <div className="product-explorer">
      <div className="catalog-toolbar">
        <label className="search-field">
          <SearchIcon />
          <span className="sr-only">Search products</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
        </label>
        <p>{filtered.length} reference {filtered.length === 1 ? "listing" : "listings"}</p>
      </div>

      <div className="category-rail" aria-label="Product categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map((product) => {
            const inCart = cart.lines.some((line) => line.id === product.id);
            return (
              <article className="product-card" key={product.id} data-reveal>
                <AtlasImage type="product" position={product.atlasPosition} label={product.name} />
                <div className="product-card-content">
                  <p className="reference-tag">Reference listing</p>
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="product-card-foot">
                    <strong>${product.price.toFixed(2)} <small>CAD</small></strong>
                    <button className="add-button" onClick={() => cart.add(product)}>
                      {inCart ? <CheckIcon /> : <CartIcon />} {inCart ? "Add another" : "Add to cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-results">
          <h3>No reference listings match that search.</h3>
          <p>Try another term or choose All categories.</p>
          <button className="text-link" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
