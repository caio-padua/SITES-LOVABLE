"""Presentation-only phone/consent checks; never submits a lead to Manager."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect

OUT = Path('/tmp/browser/finish-entry')


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 896, 'height': 638})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        for route in ['/demonstracao/paciente', '/demonstracao/clinica', '/demonstracao/colaborador', '/paciente/cadastro']:
            await page.goto('http://localhost:8080' + route, wait_until='networkidle')
            patient = route == '/paciente/cadastro'
            name = page.locator('input[autocomplete="name"]')
            phone = page.locator('input[autocomplete="tel"]')
            brazil = page.get_by_role('radio', name='Número do Brasil', exact=True)
            international = page.get_by_role('radio', name='Número internacional', exact=True)
            await name.fill('Caio Pádua')
            await expect(name).to_have_value('CAIO PADUA')
            await expect(brazil).to_be_checked()
            await phone.press_sequentially('11946554000')
            await expect(phone).to_have_value('(11) 94655-4000')
            await page.get_by_text('Número do Brasil', exact=True).click()
            await expect(phone).to_have_value('(11) 94655-4000')
            await page.get_by_text('Número internacional', exact=True).click()
            await expect(international).to_be_checked()
            await expect(brazil).not_to_be_checked()
            await expect(phone).to_have_value('+')
            await phone.press_sequentially('351912345678')
            await expect(phone).to_have_value('+351912345678')
            await page.get_by_text('Número internacional', exact=True).click()
            await expect(phone).to_have_value('+351912345678')
            await international.focus()
            await international.press('ArrowLeft')
            await expect(brazil).to_be_checked()
            await expect(phone).to_have_value('')
            await phone.fill('1134567890')
            await expect(phone).to_have_value('(11) 3456-7890')
            consent = page.get_by_role('checkbox')
            before = await consent.evaluate('(el) => getComputedStyle(el).backgroundImage')
            await consent.locator('..').click()
            await expect(consent).to_be_checked()
            after = await consent.evaluate('(el) => getComputedStyle(el).backgroundImage')
            assert before.startswith('linear-gradient') and before != after
            await consent.focus()
            await consent.press(' ')
            await expect(consent).not_to_be_checked()
            if patient:
                password = page.locator('input[autocomplete="new-password"]').first
                await password.fill('Pádua senha#2026')
                await expect(password).to_have_value('Pádua senha#2026')
            for width, height in [(896, 638), (390, 844), (320, 740)]:
                await page.set_viewport_size({'width': width, 'height': height})
                await international.scroll_into_view_if_needed()
                assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth')
                await page.locator('form').screenshot(path=str(OUT / (route.strip('/').replace('/', '-') + f'-{width}.png')))
            print('OK:', route, 'nome, Brasil/internacional, clique no texto, teclado, consentimento e três larguras')
            await page.set_viewport_size({'width': 896, 'height': 638})
        assert not errors, errors
        print('Sem erros de execução; nenhum formulário enviado.')
        await browser.close()


asyncio.run(main())