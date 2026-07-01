import {test,expect} from '@playwright/test' 

test('Remove out of stock items from Cart page', async({ page })=>{

//1. Navigate to the browser
await page.goto('https://www.flipkart.com/')
//2. Login with valid credentials
//3. Click Add to Cart button
//4. Scroll to Saved for later section
//5. Remove items that are out of stock
});