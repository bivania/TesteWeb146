import {test, expect} from '@playwright/test'

test ('Comprar produto - Script criado manualmente', async({page}) => {
   await page.goto('https://www.saucedemo.com') // Para abrir o site
   // Verificar se o nosso identidicador botão de login está visível
   // Página Inicial (Login)
   await expect (page.locator('[data-test="login-button"]')).toBeVisible()
   await page.locator('#user-name').click()
   await page.locator('#user-name').fill('standard_user')
   await page.locator('[name="password"]').click()
   await page.locator('[name="password"]').fill('secret_sauce')
   await page.locator('[data-test="login-button"]').click()

   // Página de Produtos
   await expect (page.locator('.title')).toHaveText('Products') // pode-se usat também só o ('.title')


})