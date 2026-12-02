import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect

OUT = Path("/tmp/browser/paciente-portal")
OUT.mkdir(parents=True, exist_ok=True)
BASE = "http://localhost:8080"

async def click(locator):
    await locator.click(force=True)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 896, "height": 638})
        page = await context.new_page()
        errors, network = [], []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("request", lambda req: network.append(req.url) if req.resource_type in ("xhr", "fetch") else None)

        await page.goto(BASE + "/paciente", wait_until="domcontentloaded")
        await page.get_by_role("heading", name="Portal do Paciente", exact=True).wait_for()
        await click(page.get_by_role("button", name="Continuar", exact=True))
        await page.get_by_text("Dados não conferem.", exact=True).wait_for()
        await page.get_by_label("CPF ou e-mail", exact=True).fill("maria@exemplo.com")
        await click(page.get_by_role("button", name="Continuar", exact=True))
        assert await page.locator('input[type="password"]').is_visible()
        await expect(page.get_by_text("Olá,", exact=False)).to_be_visible()
        await page.screenshot(path=str(OUT / "entrada-desktop.png"))
        await click(page.get_by_role("button", name="Esqueci minha senha", exact=True))
        await page.wait_for_url("**/paciente/recuperar")
        await page.get_by_role("heading", name="Recuperar acesso", exact=True).wait_for()

        await page.goto(BASE + "/paciente/cadastro", wait_until="domcontentloaded")
        await page.get_by_role("heading", name="Primeiro acesso", exact=True).wait_for()
        assert await page.locator("form input").count() == 8
        await click(page.get_by_role("button", name="Data de nascimento Mais prático, menos seguro", exact=True))
        await page.get_by_role("dialog").wait_for()
        assert await page.get_by_role("button", name="Aceitar e ativar", exact=True).is_disabled()
        await click(page.get_by_role("button", name="Cancelar, continuar com senha", exact=True))
        assert await page.get_by_role("dialog").count() == 0
        await click(page.get_by_role("button", name="Data de nascimento Mais prático, menos seguro", exact=True))
        await page.get_by_role("checkbox", name="Li e concordo com este termo", exact=True).check(force=True)
        await click(page.get_by_role("button", name="Aceitar e ativar", exact=True))
        assert await page.get_by_role("dialog").count() == 0
        await page.screenshot(path=str(OUT / "cadastro-desktop.png"))

        await page.goto(BASE + "/paciente/confirmar", wait_until="domcontentloaded")
        await page.get_by_role("heading", name="Confirme seu acesso", exact=True).wait_for()
        assert await page.locator(".pax-pac-code input").count() == 6
        await page.locator(".pax-pac-code input").first.fill("123456")
        await click(page.get_by_role("button", name="Confirmar", exact=True))
        await expect(page.get_by_text("Código confirmado.", exact=True)).to_be_visible()
        assert "60" in await page.get_by_text("Reenviar código em", exact=False).inner_text()

        await page.goto(BASE + "/paciente/nova-senha", wait_until="domcontentloaded")
        passwords = page.locator('input[type="password"]')
        await passwords.nth(0).fill("Clinica#2026")
        await passwords.nth(1).fill("Clinica#2026")
        assert await page.locator('.pax-pac-password-rule[data-valid="true"]').count() == 4
        await page.get_by_role("button", name="Salvar senha", exact=True).click(force=True)
        await expect(page.get_by_text("Senha definida com sucesso.", exact=True)).to_be_visible()

        await page.goto(BASE + "/paciente/recuperar", wait_until="domcontentloaded")
        await click(page.get_by_role("button", name="Enviar código", exact=True))
        await expect(page.get_by_text("Informe o CPF ou e-mail para continuar.", exact=True)).to_be_visible()
        await page.get_by_label("CPF ou e-mail", exact=True).fill("maria@exemplo.com")
        await click(page.get_by_role("button", name="Enviar código", exact=True))
        await expect(page.get_by_text("Se houver um cadastro, enviaremos as instruções.", exact=True)).to_be_visible()

        await page.goto(BASE + "/paciente/anamnese", wait_until="domcontentloaded")
        await expect(page.get_by_role("button", name="Continuar de onde parou", exact=True)).to_be_visible()
        assert await page.get_by_role("progressbar").get_attribute("aria-valuenow") == "40"

        await page.goto(BASE + "/paciente/meu-acesso", wait_until="domcontentloaded")
        await click(page.get_by_role("button", name="Entrar com data de nascimento Mais prático, porém menos seguro.", exact=True))
        await page.get_by_role("checkbox", name="Li e concordo com este termo", exact=True).check(force=True)
        await click(page.get_by_role("button", name="Aceitar e ativar", exact=True))
        await page.locator(".pax-pac-code input").first.fill("123456")
        await click(page.get_by_role("button", name="Confirmar troca", exact=True))
        await expect(page.get_by_text("Troca confirmada com sucesso.", exact=True)).to_be_visible()
        await expect(page.get_by_text("Opção atual:", exact=False)).to_be_visible()
        await click(page.get_by_role("button", name="Ler o termo completo", exact=True))
        await expect(page.get_by_role("dialog")).to_be_visible()
        assert await page.get_by_role("button", name="Aceitar e ativar", exact=True).count() == 0
        await click(page.get_by_role("button", name="Fechar", exact=True))

        await page.goto(BASE + "/paciente-demo", wait_until="domcontentloaded")
        await page.get_by_role("heading", name="Demonstração do portal do paciente", exact=True).wait_for()
        telas = ["Entrada", "Primeiro acesso", "Confirmar código", "Nova senha", "Recuperar acesso", "Início da anamnese", "Meu acesso", "Pop-up do termo"]
        estados = ["Normal", "Erro", "Carregando", "Sucesso", "Bloqueado"]
        for tela in telas:
            await click(page.get_by_role("button", name=tela, exact=True).first)
            for estado in estados:
                if tela == "Pop-up do termo" and await page.get_by_role("dialog").count():
                    await click(page.get_by_role("button", name="Fechar", exact=True))
                await click(page.get_by_role("button", name=estado, exact=True))
                if tela == "Pop-up do termo":
                    await page.get_by_role("dialog").wait_for()
                else:
                    assert await page.get_by_role("button", name=estado, exact=True).get_attribute("aria-pressed") == "true"
        await page.screenshot(path=str(OUT / "demo-termo-bloqueado.png"))
        await click(page.get_by_role("button", name="Fechar", exact=True))
        await click(page.get_by_role("button", name="Primeiro acesso", exact=True).first)
        await click(page.get_by_role("button", name="Erro", exact=True))
        await page.screenshot(path=str(OUT / "demo-cadastro-erro.png"))
        await click(page.get_by_role("button", name="Idioma EN", exact=True))
        await expect(page.get_by_role("heading", name="Patient portal demonstration", exact=True)).to_be_visible()
        await click(page.get_by_role("button", name="Idioma PT", exact=True))
        await page.set_viewport_size({"width": 390, "height": 844})
        assert await page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        await page.screenshot(path=str(OUT / "demo-mobile.png"))
        for rota in ["/paciente", "/paciente/cadastro", "/paciente/confirmar", "/paciente/nova-senha", "/paciente/recuperar", "/paciente/anamnese", "/paciente/meu-acesso"]:
            await page.goto(BASE + rota, wait_until="domcontentloaded")
            await page.locator(".pax-pac-card").first.wait_for()
            assert await page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Overflow mobile: {rota}"
        await page.screenshot(path=str(OUT / "meu-acesso-mobile.png"))

        assert errors == [], errors
        assert network == [], network
        print("PACIENTE_OK: 7 rotas + demo; 8 telas x 5 estados; PT/EN; modal; código; mobile")
        print("PAGE_ERRORS", errors)
        print("XHR_FETCH", network)
        await browser.close()

asyncio.run(main())
