import {test, expect} from '@playwright/test';

test('Api Testing', async ({request}) => {

    const postAPIrequest= await request.post('/booking', {
        data:{

    "firstname":"John",
   "lastname": "H",
    "totalprice": 1000,
    "depositpaid": true,
    "bookingdates":{
        "checkin":"2018-01-01",
        "checkout":"2019-01-01"
    },
    "additionalneeds":"super bowls"

        }

    });
    const postAPIresponse= await postAPIrequest.json();
    console.log(postAPIresponse);

    //status code validation

     expect(postAPIrequest.ok).toBeTruthy();
    expect(postAPIrequest.status()).toBe(200);

    //validate JSON API response
    expect(postAPIresponse.booking).toHaveProperty("firstname","John");
    expect(postAPIresponse.booking).toHaveProperty("depositpaid",true);

        //validate nested JSON response
        
        expect(postAPIresponse.booking.bookingdates).toHaveProperty("checkin","2018-01-01");

//post request using static JSON file



});