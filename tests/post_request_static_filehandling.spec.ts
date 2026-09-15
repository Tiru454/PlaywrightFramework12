import { test, expect } from '@playwright/test';
import postRequestJson from '../test-data/post_request_body.json';

test('test post request static JSON file', async ({ request }) => {
  const response = await request.post('/booking', {
    data: postRequestJson,
  });
//status code validation on post response not on JSON response
    expect(response.ok()).toBeTruthy();

  const responseBody = await response.json();
  console.log(responseBody);
  expect(responseBody.booking).toHaveProperty('firstname', 'John');
  expect(responseBody.booking).toHaveProperty('depositpaid', true);
  expect(responseBody.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');

});