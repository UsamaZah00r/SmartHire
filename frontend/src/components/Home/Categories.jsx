import React from 'react'
import CategoriesCard from './CategoriesCard'

function Categories() {
  return (
    <section className="m-4">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="font-extrabold uppercase my-4 text-2xl">Categories</h1>
        <p className="font-light my-2 text-gray-600">Mauris ut cursus nunc. Morbi eleifend, ligula at consectetur vehicula</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          <CategoriesCard />
          <CategoriesCard />
          <CategoriesCard />
          <CategoriesCard />
          <CategoriesCard />
          <CategoriesCard />
        </div>
      </div>
    </section>
  );
}

export default Categories;