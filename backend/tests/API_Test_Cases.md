
# API Testing - Vyankatesh Smart Irrigation

## Module: Product and Inventory Management

| Test ID | API Method | Endpoint | Test Scenario | Test Input | Expected Result | Actual Result |
|---|---|---|---|---|---|---|
| TC01 | GET | /api/products | Fetch all products | No input | Status 200 and products list | Pending |
| TC02 | GET | /api/products | Fetch products when database is empty | Empty database | Status 200 and empty array | Pending |
| TC03 | POST | /api/products | Add product with valid details | Valid product data | Status 201 and product created | Pending |
| TC04 | POST | /api/products | Add product with invalid or missing data | Missing required fields | Error response | Pending |
| TC05 | PUT | /api/products/:id | Update existing product | Valid product ID and updated data | Status 200 and updated product | Pending |
| TC06 | PUT | /api/products/:id | Update product with invalid ID | Invalid ID | Error response | Pending |
| TC07 | DELETE | /api/products/:id | Delete existing product | Valid product ID | Status 200 and success message | Pending |
| TC08 | DELETE | /api/products/:id | Delete non-existing product | Non-existing ID | Status 404 | Pending |
| TC09 | PUT | /api/products/:id/stock | Add stock successfully | Type: in, Quantity: 10 | Stock increases by 10 | Pending |
| TC10 | PUT | /api/products/:id/stock | Remove stock successfully | Type: out, Quantity: 5 | Stock decreases by 5 | Pending |
| TC11 | PUT | /api/products/:id/stock | Remove more stock than available | Type: out, Quantity greater than stock | Status 400, insufficient stock | Pending |
| TC12 | PUT | /api/products/:id/stock | Update stock with invalid quantity or type | Quantity: -5 or invalid type | Status 400 | Pending |

## Testing Summary

- Total Test Cases: 12
- Passed: Pending
- Failed: Pending
- Not Executed: 12

## Conclusion

These test cases are designed to verify the functionality, validation,
error handling, and reliability of the Product and Inventory Management APIs.
