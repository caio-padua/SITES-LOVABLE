import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright, expect
OUT=Path('/tmp/browser/entry-refinement')
ROUTES=['/login','/convite','/admin','/demonstracao','/demonstracao/clinica','/demonstracao/colaborador','/demonstracao/paciente','/paciente','/paciente/cadastro','/paciente/confirmar','/paciente/nova-senha','/paciente/recuperar','/paciente/anamnese','/paciente/meu-acesso','/paciente-demo']
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  page=await browser.new_page(viewport={'width':896,'height':638})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto('http://localhost:8080/login',wait_until='networkidle')
  user=page.locator('#login-username'); pw=page.locator('input[autocomplete="current-password"]')
  await user.press_sequentially('12345678901')
  await expect(user).to_have_value('123.456.789-01')
  await user.press('Enter'); await expect(pw).to_be_focused()
  await user.focus(); await user.press(' '); await expect(pw).to_be_focused()
  await pw.fill('12345678901'); await pw.press(' '); await expect(pw).to_have_value('12345678901 ')
  await page.get_by_role('button',name='Mostrar senha',exact=True).click()
  await pw.focus(); await pw.press(' '); await expect(pw).to_have_value('12345678901  ')
  await page.get_by_role('button',name='Ocultar senha',exact=True).click()
  await pw.fill('Senha#2026'); await user.fill('caio@clinica.com.br'); await user.press('Enter'); await expect(pw).to_be_focused()
  await page.screenshot(path=str(OUT/'login-896.png'))
  await pw.press('Tab'); assert not await pw.evaluate('(el)=>el===document.activeElement')
  await page.goto('http://localhost:8080/paciente/cadastro',wait_until='networkidle')
  cpf=page.locator('#pax-pac-cpf'); await cpf.press_sequentially('12345678901'); await expect(cpf).to_have_value('123.456.789-01')
  await cpf.press('Enter'); assert not await cpf.evaluate('(el)=>el===document.activeElement')
  await page.goto('http://localhost:8080/paciente',wait_until='networkidle')
  ident=page.locator('#pax-pac-identificador'); await ident.press_sequentially('12345678901'); await expect(ident).to_have_value('123.456.789-01')
  await ident.fill('maria@exemplo.com'); await ident.press('Enter'); await expect(page.locator('input[autocomplete="current-password"]')).to_be_visible()
  await page.goto('http://localhost:8080/paciente/recuperar',wait_until='networkidle')
  ident=page.locator('#pax-pac-recuperar-identificador'); await ident.press_sequentially('12345678901'); await expect(ident).to_have_value('123.456.789-01')
  results=[]
  for width,height in [(1366,900),(896,638),(390,844),(320,740)]:
   await page.set_viewport_size({'width':width,'height':height})
   for route in ROUTES:
    await page.goto('http://localhost:8080'+route,wait_until='networkidle')
    await page.locator('.parxis-login-page').wait_for()
    data=await page.evaluate('''()=>({overflow:document.documentElement.scrollWidth>innerWidth,cards:[...document.querySelectorAll('.parxis-login-card')].map(el=>({bg:getComputedStyle(el).backgroundImage,frame:getComputedStyle(el,'::before').backgroundImage})),fields:[...document.querySelectorAll('.parxis-login-field input,.pax-pac-code input')].map(el=>({color:getComputedStyle(el).color,font:getComputedStyle(el).fontFamily,bg:getComputedStyle(el).backgroundImage}))})''')
    assert not data['overflow'],(width,route,'overflow')
    assert all(c['bg'].startswith('linear-gradient') and c['frame'].startswith('linear-gradient') for c in data['cards']),(width,route,data)
    assert all('Source Sans 3' in c['font'] and c['bg'].startswith('linear-gradient') for c in data['fields']),(width,route,data)
    results.append({'width':width,'route':route,'cards':len(data['cards']),'fields':len(data['fields'])})
    if route=='/login':await page.screenshot(path=str(OUT/f'login-{width}.png'))
    if width==390 and route in ['/paciente/cadastro','/convite']:await page.screenshot(path=str(OUT/(route.strip('/').replace('/','-')+'.png')))
  print(json.dumps({'views':len(results),'errors':errors,'results':results}))
  assert not errors,errors
  await browser.close()
asyncio.run(main())
