const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLSchema,
} = require("graphql");
const products = require("./data.js");

// Product type
const productType = new GraphQLObjectType({
  name: "productType",
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    price: { type: GraphQLInt },
    categoryId: { type: GraphQLInt },
  }),
});

// Root mutation implementation
const Rootmutation = new GraphQLObjectType({
  name: "Rootmutation",
  fields: () => ({
    addProduct: {
      type: productType,
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        price: { type: new GraphQLNonNull(GraphQLInt) },
        categoryId: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve(_, { name, price, categoryId }) {
        const newProduct = {
          id: String(products.length + 1),
          name,
          price,
          categoryId,
        };
        products.push(newProduct);
        return newProduct;
      },
    },
    updateProductByID: {
      type: productType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        name: { type: GraphQLString },
        price: { type: GraphQLInt },
        categoryId: { type: GraphQLInt },
      },
      resolve(_, { id, name, price, categoryId }) {
        const selectedProduct = products.find((product) => product.id === id);
        selectedProduct.name = name;
        selectedProduct.price = price;
        selectedProduct.categoryId = categoryId;
        return selectedProduct;
      },
    },
  }),
});

// Root query implementation
const RootQuery = new GraphQLObjectType({
  name: "RootQuery",
  fields: () => ({
    getProducts: {
      type: new GraphQLList(productType),
      resolve() {
        return products;
      },
    },
    getProductByID: {
      type: productType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve(_, { id }) {
        const selectedProduct = products.find((product) => product.id === id);
        return selectedProduct;
      },
    },
  }),
});

// Export schema
module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Rootmutation,
});
