import React from 'react';
import Head from 'next/head';
import Image from 'next/image';

const products = [
  {
    name: 'HEADLESS SHELLON',
    form: 'Raw,BLANCHED / COOKED',
    varieties: 'Sea White,Sea Tiger,Pink,Brown,Poovalan,Black Tiger,Vannamei',
    style: 'BLOCK / PAN / IQF',
    sizeGrades: '8/12, 11/15, 13/15, 16/20, 21/25, 26/30, 31/35, 36/40, 41/40, 41/50, 51/60, 61/70, 71/90, 91/110 pieces per Lb OR as requirement of the costumer',
    packing: '6 x 2Kg - Block, 6 x 2Kg - Pan, 6 x 1.8Kg - Block, 6 x 1.4Kg - Block, 10 x 1Kg - IQF, 1 x 10Kg - IQF Custom-made',
    image: '/images/harbour.png', // Using one of your existing images as a placeholder
  },
  {
    name: 'HEADLESS SHELLON EASYPEEL',
    form: 'Raw,BLANCHED / COOKED',
    varieties: 'Pink,Brown,Poovalan,Black Tiger,Vannamei',
    style: 'BLOCK / IQF',
    sizeGrades: '8/12, 11/15, 16/20, 21/25, 26/30, 31/35, 36/40, pieces per Lb OR as requirement of the costumer',
    packing: '6 x 2Kg â€“ Block, 6 x 1.8Kg -Block, 10 x 1Kg - IQF, 1 x 10Kg â€“ IQF Custom-made',
    image: '/images/seafood-hero.jpeg', // Using one of your existing images as a placeholder
  },
  // Add more products here following the same structure
];

const ProductsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Head>
        <title>Our Products</title>
      </Head>
      <h1 className="text-4xl font-bold text-center mb-12">Our Products</h1>

      <div className="space-y-16">
        {products.map((product, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center py-6 ${index % 2 === 0 ? 'md:space-x-8' : 'md:space-x-reverse md:space-x-8'}`}
          >
            <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'} relative pb-2/3`}>
              <Image
                src={product.image}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-2 md:border-l-4 md:border-orange-500 md:pl-4' : 'md:order-1 md:border-r-4 md:border-orange-500 md:pr-4'}`}>
              <h2 className="text-3xl font-semibold mb-4">{product.name}</h2>
              <div className="space-y-4 text-gray-700">
                <p><strong>Form:</strong> {product.form}</p>
                <p><strong>Varieties:</strong> {product.varieties}</p>
                <p><strong>Style:</strong> {product.style}</p>
                <p><strong>Size Grades:</strong> {product.sizeGrades}</p>
                <p><strong>Packing:</strong> {product.packing}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
