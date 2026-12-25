"use client";

import { useMemo, useState } from "react";
import { menuCategories } from "@/data/menu";
import { photo } from "@/lib/images";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";

const categories = [{ id: "all", name: "All" }, ...menuCategories.map((category) => ({ id: category.id, name: category.name }))];

type FilterState = {
  category: string;
  search: string;
  tag: string | null;
};

export default function MenuPage() {
  const [filters, setFilters] = useState<FilterState>({ category: "all", search: "", tag: null });

  const items = useMemo(() => {
    const data = menuCategories.flatMap((category) =>
      category.items.map((item) => ({ ...item, category: category.name, categoryId: category.id }))
    );

    return data.filter((item) => {
      if (filters.category !== "all" && item.categoryId !== filters.category) {
        return false;
      }
      if (filters.tag && !item.tags.includes(filters.tag)) {
        return false;
      }
      if (filters.search) {
        const term = filters.search.toLowerCase();
        return (
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.tags.some((tag) => tag.toLowerCase().includes(term))
        );
      }
      return true;
    });
  }, [filters]);

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    menuCategories.forEach((category) => category.items.forEach((item) => item.tags.forEach((tag) => tags.add(tag))));
    return Array.from(tags);
  }, []);

  return (
    <>
      <PageHero
        title="Everything we’re baking"
        description="From buttery croissants to celebration cakes, each bake is made from scratch with thoughtfully sourced ingredients."
        image={photo("1495147466023-ac5c588e2e94", 1000)}
        imageAlt="Rows of fruit tartlets topped with berries and edible flowers"
      />

      <div className="sticky top-[76px] z-30 bg-page pt-6">
        <div className="wrap flex flex-col gap-3 border-b-2 border-ink/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-1"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={filters.category === category.id}
                onClick={() => setFilters((prev) => ({ ...prev, category: category.id }))}
                className={clsx("chip", filters.category === category.id && "chip-on")}
              >
                {category.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2 lg:w-[400px] lg:flex-none">
            <input
              type="search"
              aria-label="Search the menu"
              placeholder="Search the menu"
              value={filters.search}
              onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
              className="field !rounded-full !px-5"
            />
            <select
              aria-label="Filter by tag"
              value={filters.tag ?? ""}
              onChange={(event) => setFilters((prev) => ({ ...prev, tag: event.target.value || null }))}
              className="field max-w-[10rem] !rounded-full !pl-5 !pr-10"
            >
              <option value="">All tags</option>
              {availableTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="wrap space-y-20 pb-20 pt-12">
        {menuCategories.map((category) => {
          const filteredItems = items.filter((item) => item.categoryId === category.id);
          if (filteredItems.length === 0) return null;
          return (
            <section key={category.id} aria-labelledby={`menu-${category.id}`}>
              <h2 id={`menu-${category.id}`} className="h-section">
                {category.name}
              </h2>
              <p className="mt-2 max-w-[60ch] text-lg text-ink/80">{category.description}</p>
              <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} category={category.name} />
                ))}
              </div>
            </section>
          );
        })}

        {items.length === 0 && (
          <div className="rounded-[2rem] bg-sugar px-6 py-16 text-center">
            <h2 className="text-3xl">No bakes match that</h2>
            <p className="mt-3 text-ink/85">Try a different word, or go back to the full menu.</p>
            <button
              type="button"
              className="btn-primary mt-6"
              onClick={() => setFilters({ category: "all", search: "", tag: null })}
            >
              Show everything
            </button>
          </div>
        )}
      </div>
    </>
  );
}
