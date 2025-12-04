const {test, expect} = require('@playwright/test')
const postData = require('../test-data/post-data.json')

  test('should be able to create a new post', async ({request}) => {
    const url = "/posts";
    const options = {
      headers: {
        'Content-type': 'application/json; charset=UTF-8'
      },
      data: postData
    }
    // Send a POST request
    const response = await request.post(url, options);
    const responseBody = await response.json();

    // Print out the response
    console.log(response.status());
    console.log(responseBody);

    // verification
    expect(response.status()).toBe(201)
    const {title, body, userId, id} = responseBody;
    expect(title).toBe(postData.title);
    expect(body).toBe(postData.body);
    expect(userId).toBe(postData.userId);
    expect(id).toBeTruthy();
})
