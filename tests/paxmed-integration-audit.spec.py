"""Manager migration: mocked writes, live status lookup, no production records created."""
import asyncio
import json
from pathlib import Path
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(reduced_motion='reduce', viewport={"width":896,"height":678})
        page = await context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        requests = []
        mode = {'fail': True}
        async def external(route):
            req = route.request
            requests.append((req.url, req.post_data_json))
            if mode['fail']:
                await route.fulfill(status=503, content_type='application/json', body='{"error":"unavailable"}')
            elif req.url.endswith('/vitrine-convites/status'):
                await route.fulfill(status=200, content_type='application/json', body='{"found":true,"status":"recebida","criadoEm":"2026-12-08T00:00:00Z","atualizadoEm":"2026-12-08T00:00:00Z"}')
            elif req.url.endswith('/vitrine-convites'):
                await route.fulfill(status=201, content_type='application/json', body='{"ok":true,"protocolo":"PXM-ABCD-2345"}')
            else:
                await route.fulfill(status=200, content_type='application/json', body='{"ok":true}')
        await context.route('**/api/vitrine-contatos', external)
        await context.route('**/api/vitrine-convites', external)
        await context.route('**/api/vitrine-convites/status', external)
        local_writes = []
        page.on('request', lambda req: local_writes.append(req.url) if '/rest/v1/' in req.url else None)
        await page.goto('http://localhost:8080', wait_until='networkidle')
        for name, value in {'nome':'Auditoria integração','email':'audit@example.invalid','clinica':'Clínica auditoria','necessidade':'Verificar integração do Manager'}.items():
            await page.locator(f'[name="{name}"]').fill(value)
        await page.locator('[name="especialidade"]').select_option(index=1)
        await page.locator('#contato input[type="checkbox"]').check()
        submit = page.locator('#contato button[type="submit"]')
        await submit.press('Enter')
        await page.wait_for_timeout(800)
        assert await submit.count() == 1
        assert await page.locator('[name="nome"]').input_value() == 'Auditoria integração'
        await page.locator('#contato').screenshot(path='/tmp/browser/manager-migration/contact-failure.png')
        mode['fail'] = False
        await submit.press('Enter')
        await page.wait_for_timeout(800)
        assert await page.locator('#contato form').count() == 0
        assert len(requests) == 2 and all(url == 'https://paxmed.com.br/api/vitrine-contatos' for url, _ in requests)
        assert requests[1][1]['consentimento'] is True
        await page.locator('#contato').screenshot(path='/tmp/browser/manager-migration/contact-success.png')
        await page.goto('http://localhost:8080/convite', wait_until='networkidle')
        for name, value in {'nome':'Auditoria integração','email':'audit@example.invalid','crm':'12345','uf':'SP','especialidade':'Integrativa','cidade':'São Paulo'}.items():
            await page.locator(f'[name="{name}"]').fill(value)
        await page.locator('input[type="checkbox"]').check()
        await page.get_by_role('button', name='Enviar solicitação').press('Enter')
        await page.get_by_test_id('protocolo').wait_for()
        assert await page.get_by_test_id('protocolo').inner_text() == 'PXM-ABCD-2345'
        await page.get_by_role('button', name='Consultar', exact=True).press('Enter')
        await page.wait_for_timeout(800)
        await page.screenshot(path='/tmp/browser/manager-migration/invite-success.png')
        assert not local_writes
        print('Mocked contact: HTTP failure retains form; acknowledged success confirms. Invite: Manager protocol returned and status consulted. No local database requests.')
        # Real read-only lookup through UI, deliberately nonexistent identity.
        await context.unroute('**/api/vitrine-convites/status', external)
        await page.goto('http://localhost:8080/convite', wait_until='networkidle')
        print('Query inputs:', await page.locator('input').evaluate_all('(els) => els.map(e=>({name:e.name,placeholder:e.placeholder}))'))
        # Query fields are the last two non-checkbox inputs.
        inputs = page.locator('input:not([type="checkbox"])')
        await inputs.nth(await inputs.count()-2).fill('PXM-ZZZZ-9999')
        await inputs.nth(await inputs.count()-1).fill('migration-check@example.invalid')
        await page.get_by_role('button', name='Consultar', exact=True).press('Enter')
        await page.get_by_text('Não foi possível consultar agora.', exact=False).wait_for(timeout=25000)
        assert await page.get_by_test_id('status').count() == 0
        print('Live localhost lookup: Manager rejects this origin; UI shows failure, not a false missing-record result.')
        await page.screenshot(path='/tmp/browser/manager-migration/live-query.png')
        await page.goto('http://localhost:8080/admin', wait_until='networkidle')
        assert await page.locator('a[href="https://paxmed.com.br/vitrine-contatos"]').count() == 1
        assert await page.locator('input[type="password"]').count() == 0
        await page.locator('a[href="https://paxmed.com.br/vitrine-contatos"]').press('Enter')
        await page.wait_for_load_state('domcontentloaded')
        await page.wait_for_timeout(2500)
        print('Manager panel access lands:', page.url)
        await page.screenshot(path='/tmp/browser/manager-migration/manager-gate.png')
        await page.goto('http://localhost:8080/admin', wait_until='networkidle')
        await page.set_viewport_size({'width':390,'height':844})
        await page.screenshot(path='/tmp/browser/manager-migration/admin-mobile.png')
        assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print('Page errors observed:', errors)
        await browser.close()

asyncio.run(main())
