
const request = require("supertest");

jest.mock("../models/Product", () => {
  const Product = jest.fn();

  Product.find = jest.fn();
  Product.findById = jest.fn();
  Product.findByIdAndUpdate = jest.fn();
  Product.findByIdAndDelete = jest.fn();

  return Product;
});

const Product = require("../models/Product");
const app = require("../app");

describe("Vyankatesh Smart Irrigation API Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // TC01 - Backend Running
  test("TC01 - Backend should be running", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe(
      "Vyankatesh Smart Irrigation Backend is Running!"
    );
  });

  // TC02 - Get All Products
  test("TC02 - Should get all products", async () => {
    const products = [{ name: "Drip Pipe", quantity: 100 }];

    Product.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue(products)
    });

    const response = await request(app).get("/api/products");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(products);
  });

  // TC03 - Add Product
  test("TC03 - Should add a new product", async () => {
    const productData = {
      name: "PVC Connector",
      category: "Drip Irrigation",
      price: 50,
      quantity: 20,
      unit: "Piece"
    };

    Product.mockImplementationOnce((data) => ({
      save: jest.fn().mockResolvedValue({
        _id: "123",
        ...data
      })
    }));

    const response = await request(app)
      .post("/api/products")
      .send(productData);

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe("PVC Connector");
  });

  // TC04 - Invalid Product
  test("TC04 - Should handle product save error", async () => {
    Product.mockImplementationOnce(() => ({
      save: jest.fn().mockRejectedValue(
        new Error("Product validation failed")
      )
    }));

    const response = await request(app)
      .post("/api/products")
      .send({ name: "Invalid Product" });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Product validation failed");
  });

  // TC05 - Update Product
  test("TC05 - Should update product", async () => {
    Product.findByIdAndUpdate.mockResolvedValue({
      _id: "123",
      name: "Updated Pipe"
    });

    const response = await request(app)
      .put("/api/products/123")
      .send({ name: "Updated Pipe" });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
      "Product updated successfully"
    );
  });

  // TC06 - Product Not Found During Update
  test("TC06 - Should return 404 when product is not found", async () => {
    Product.findByIdAndUpdate.mockResolvedValue(null);

    const response = await request(app)
      .put("/api/products/999")
      .send({ name: "Unknown Product" });

    expect(response.statusCode).toBe(404);
  });

  // TC07 - Delete Product
  test("TC07 - Should delete product", async () => {
    Product.findByIdAndDelete.mockResolvedValue({
      _id: "123"
    });

    const response = await request(app)
      .delete("/api/products/123");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
      "Product deleted successfully"
    );
  });

  // TC08 - Delete Missing Product
  test("TC08 - Should return 404 for missing product", async () => {
    Product.findByIdAndDelete.mockResolvedValue(null);

    const response = await request(app)
      .delete("/api/products/999");

    expect(response.statusCode).toBe(404);
  });

  // TC09 - Stock In
  test("TC09 - Should increase product stock", async () => {
    const product = {
      quantity: 20,
      save: jest.fn().mockResolvedValue(true)
    };

    Product.findById.mockResolvedValue(product);

    const response = await request(app)
      .put("/api/products/123/stock")
      .send({ type: "in", quantity: 10 });

    expect(response.statusCode).toBe(200);
    expect(product.quantity).toBe(30);
  });

  // TC10 - Stock Out
  test("TC10 - Should decrease product stock", async () => {
    const product = {
      quantity: 30,
      save: jest.fn().mockResolvedValue(true)
    };

    Product.findById.mockResolvedValue(product);

    const response = await request(app)
      .put("/api/products/123/stock")
      .send({ type: "out", quantity: 5 });

    expect(response.statusCode).toBe(200);
    expect(product.quantity).toBe(25);
  });

  // TC11 - Insufficient Stock
  test("TC11 - Should reject insufficient stock", async () => {
    Product.findById.mockResolvedValue({
      quantity: 5,
      save: jest.fn()
    });

    const response = await request(app)
      .put("/api/products/123/stock")
      .send({ type: "out", quantity: 10 });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Insufficient stock");
  });

  // TC12 - Invalid Stock Details
  test("TC12 - Should reject invalid stock details", async () => {
    const response = await request(app)
      .put("/api/products/123/stock")
      .send({ type: "invalid", quantity: -5 });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Invalid stock details");
  });
});
