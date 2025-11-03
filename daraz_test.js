import { By,Key,Builder, Browser } from "selenium-webdriver";



async function daraz(){

   const driver = await new Builder().forBrowser(Browser.CHROME).build();
   await driver.manage().window().maximize();

   await driver.get("https://www.daraz.com.bd/#?");
   

   await driver.findElement(By.xpath("//a[text()='Login']")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//input[@placeholder='Please enter your Phone or Email']")).sendKeys("01813193205");
   await driver.findElement(By.xpath("//input[@placeholder='Please enter your password']")).sendKeys("Abir2001@#");
//    await driver.findElement(By.xpath("//svg[@fill='none']"));

//    await driver.findElement(By.xpath("//div[text()='Phone Number']")).click();
//    await driver.findElement(By.xpath("//div[contains(@class,'iweb-button-mask')]")).click();
//    await driver.findElement(By.xpath("//input[@placeholder ='Please enter your phone number']")).sendKeys("1813193205");
   await driver.sleep(2000);
   await driver.findElement(By.xpath("//div[@class ='iweb-button-mask']")).click();
   await driver.sleep(2000);
   await driver.findElement( By.xpath("//input[@class='search-box__input--O34g']")).click();
   await driver.sleep(2000);
   await driver.findElement( By.xpath("//input[@class='search-box__input--O34g']")).sendKeys("smart watch");
   await driver.sleep(2000);
   await driver.findElement(By.xpath("//input[@class='search-box__input--O34g']")).sendKeys(Key.ENTER);
   await driver.sleep(2000);
   await driver.findElement(By.xpath("//h1[normalize-space(text())='Timack® New ZL02D Men Smart Watch Full Touch Screen Sport Fitness Tracker IP68 Waterproof Bluetooth Smartwatch for Men Women Smartphone']")).click();
   await driver.sleep(2000);

   // await driver.findElement(By.xpath("//span[@class='next-number-picker-handler-up-inner']")).click();
   // await driver.sleep(2000);

   await driver.findElement(By.xpath("//span[text()='Add to Cart']")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//i[contains(@class,'next-icon next-icon-close')]")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//div[@class='lzd-nav-cart']//span[1]")).click();
   //await driver.navigate().back();
   await driver.sleep(2000);

   await driver.navigate().back();
   await driver.navigate().back();
   await driver.navigate().back();

   await driver.sleep(2000);

   await driver.findElement(By.xpath("//input[@class='search-box__input--O34g']")).click();
   await driver.sleep(2000);
   await driver.findElement(By.xpath("//input[@class='search-box__input--O34g']")).sendKeys("airpods");
   await driver.sleep(2000);
   await driver.findElement(By.xpath("//input[@class='search-box__input--O34g']")).sendKeys(Key.ENTER);
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//a[@title='AirPods Pro 2nd genaration Made in Dubai Wireless Charging Bluetooth Earbuds']")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//span[text()='Add to Cart']")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//i[contains(@class,'next-icon next-icon-close')]")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("//div[@class='lzd-nav-cart']//span[1]")).click();   
   await driver.sleep(2000);

   await driver.findElement(By.xpath("(//input[@type='checkbox'])[2]")).click();
   await driver.sleep(2000);

   await driver.findElement(By.xpath("(//label[@class='next-checkbox checkout-shop-checkbox ']//input)[2]")).click();
   await driver.sleep(2000);

  
   await driver.findElement(By.xpath("(//button[contains(@class,'next-btn next-btn-primary')])[2]")).click();
   await driver.sleep(2000);



   // await driver.findElement(By.xpath("(//input[@type='checkbox'])[2]")).click();
   // await driver.sleep(2000);

   // await driver.findElement(By.xpath("(//span[contains(@class,'lazada lazada-ic-Delete')])[2]")).click();
   // await driver.sleep(2000);

   // await driver.findElement(By.xpath("(//button[contains(@class,'next-btn next-btn-primary')])[2]")).click();
   // await driver.sleep(2000);

   // await driver.findElement(By.xpath("(//button[@type='button'])[2]")).click()
   // await driver.sleep(9000);
   // await driver.findElement(By.xpath("//span[@class='next-number-picker-handler-down-inner']")).click();
   // await driver.sleep(2000);
   // await driver.findElement(By.xpath("//span[normalize-space(text())='Buy Now']")).click();
   // await driver.sleep(6000);
   //await driver.findElement(By.xpath("//div[@class='lzd-nav-cart']//span[1]")).click();
   
   
   


   await driver.quit();


}

daraz();