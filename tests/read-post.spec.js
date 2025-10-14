import test, { expect } from "@playwright/test";

test("busca por uma materia e abre a matéria na segunda página", 
    async ({
        page,
    })=>{
       const searchTerm ="Bolsonaro";

     await page.goto("https://www.cnnbrasil.com.br/");

     await page.getByRole('searchbox', { name: 'Buscar' }).click();

     await page.getByRole('searchbox', { name: 'Buscar' }).fill("Bolsonaro");

     await page.getByRole('searchbox', { name: 'Buscar' }).press("Enter");
        
     await page.getByRole('link', { name: 'Ir para página 2', exact: true }).click();
     
     await page.locator("[data-section='article_list'] > li:nth-child(2)>figure>a").click();

     await page.waitForTimeout(1500);

     await expect(page.locator("article")).toContainText(searchTerm);

     await page.waitForTimeout(2000);
})