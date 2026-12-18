const { test } = require('../support/index')


test('Deve logar como Administrador', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'pwd123')
    await page.movies.isLoggedIn()
})

test('Nao deve logar com senha Incorreta', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'abc123')

    const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
    await page.toast.containText(message)
})

test('Nao deve logar quando o e-mail é inválido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('www.rafael.com.br', 'abc123')
    await page.login.alertHaveText('Email incorreto')
})

test('Nao deve logar quando o e-mail for vazio', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', 'abc123')
    await page.login.alertHaveText('Campo obrigatório')
})

test('Nao deve logar quando a senha for vazia', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('rafael@yahoo.com', '')
    await page.login.alertHaveText('Campo obrigatório')
})

test('Nao deve logar quando nenhum campo é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', '')
    await page.login.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
})