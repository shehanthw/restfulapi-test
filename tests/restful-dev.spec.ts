
import { test, expect } from "../src/base-test";
import { newObject, updatedObject } from "../src/utils/data/restful-dev.data";

let createdId: string;

test.describe("api-tests", () => {
  test("Verify getting a list of all objetcs", async ({ restfulApiDev }) => {
    const response = await restfulApiDev.getAllItems();
    expect(response.status(), { message: "GET all items, status should be 200" }).toBe(200);
  });

  test(`Verify adding an object using POST`, async ({ restfulApiDev }) => {
    const response = await restfulApiDev.createNewItem(newObject);

    const responseBody = await response.json();
    createdId = responseBody.id;
    
    expect(responseBody, { message: "Adding new object, response should contain a id" }).toHaveProperty('id');
    expect(response.status(), { message: "Adding new object, status should be 201" }).toBe(201);
  });


  test(`Verify getting a single object`, async ({ restfulApiDev }) => {
    const response = await restfulApiDev.getItemById(createdId);
    const responseBody = await response.json();

    
    expect(responseBody.name, { message: "GET a single object, response should contain expected name" }).toBe('Iphone 16 pro max');
    expect(response.status(), { message: "GET a single object, status should be 200" }).toBe(200);
  });

  test(`Verify updating added object`, async ({ restfulApiDev }) => {
    const response = await restfulApiDev.updateById(createdId, updatedObject);
    const responseBody = await response.json();
    
    expect(responseBody.name, { message: "Update object, response should contain expected name" }).toBe('Iphone 15 pro max');
    expect(response.status(), { message: "Update object, status should be 200" }).toBe(200);
  });

  test(`Verify deleting added object`, async ({ restfulApiDev }) => {
    const response = await restfulApiDev.deleteById(createdId);
  
    expect(response.status(), { message: "Delete object, status should be 200" }).toBe(200);
  });
});
