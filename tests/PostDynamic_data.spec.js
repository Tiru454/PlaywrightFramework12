import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test("post request dynamic data", async ({ request }) => {

    const Fname = faker.person.firstName();
    const Lname = faker.person.lastName();
    //with luxon
    // import { DateTime } from 'luxon';

    // const checkInDate = DateTime.now().toISODate();
    // const checkOutDate = DateTime.now().plus({ days: 4 }).toISODate();
    const formatDate = (date) => date.toISOString().slice(0, 10);
    const addDays = (date, days) => {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    };

    const checkInDate = formatDate(new Date());
    const checkOutDate = formatDate(addDays(new Date(), 4));

    const response = await request.post('/booking', {
        data: {

            "firstname": Fname,
            "lastname": Lname,
            "totalprice": 1000,
            "depositpaid": true,
            "bookingdates": {
                "checkin": checkInDate,
                "checkout": checkOutDate
            },
            "additionalneeds": "super bowls"

        }
    });
    //status code validation on post response not on JSON response
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.booking).toHaveProperty('firstname', Fname);
    expect(responseBody.booking).toHaveProperty('depositpaid', true);
    expect(responseBody.booking.bookingdates).toHaveProperty('checkin', checkInDate);







})