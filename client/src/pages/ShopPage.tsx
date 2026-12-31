import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price_asc' | 'price_desc';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.categorySlug === activeCategory;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.specs.wattage.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.sellingPrice - b.sellingPrice);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.sellingPrice - a.sellingPrice);
    }
    return list;
  }, [activeCategory, sortBy, query]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === activeCategory);

  const setCategory = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      {/* Lime-Aura Header */}
      <section className="lime-aura-hero w-full pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                Catalog
              </span>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
                {activeCategoryObj ? activeCategoryObj.name : 'All Appliances'}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search kettle, chopper, 1500W..."
                  aria-label="Search appliances"
                  className="input-field pl-11 pr-10 shadow-[0_3px_0_#0E0E0E]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#555555] hover:bg-[#EFEFEF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="neo-card flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-full border-[1.5px] border-[#0E0E0E] px-4 py-1.5 text-xs font-bold transition ${
                activeCategory === 'all'
                  ? 'bg-[#C8F558] text-[#0E0E0E] shadow-[0_2px_0_#0E0E0E]'
                  : 'bg-white text-[#0E0E0E] hover:bg-[#F4F5F2]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`rounded-full border-[1.5px] border-[#0E0E0E] px-4 py-1.5 text-xs font-bold transition ${
                    activeCategory === cat.slug
                      ? 'bg-[#C8F558] text-[#0E0E0E] shadow-[0_2px_0_#0E0E0E]'
                      : 'bg-white text-[#0E0E0E] hover:bg-[#F4F5F2]'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <SlidersHorizontal className="h-4 w-4 text-[#555555]" />
            <select
              id="sort"
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border-[1.5px] border-[#0E0E0E] bg-white px-4 py-1.5 text-xs font-bold text-[#0E0E0E] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <p className="mt-6 text-xs font-semibold text-[#555555]">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'appliance' : 'appliances'}
        </p>

        {filteredProducts.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="neo-card mt-6 p-12 text-center">
            <h2 className="font-heading text-xl font-extrabold">No matching appliances</h2>
            <p className="mt-2 text-xs text-[#555555]">
              Try clearing your search or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="btn-primary mt-5"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
