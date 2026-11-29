"""Check the official destination in every rendered access-button position."""
import asyncio
import re
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        for width, height in [(1440, 900), (851, 622), (390, 844)]:
            page = await browser.new_page(viewport={"width": width, "height": height})
            await page.goto("http://localhost:8080", wait_until="networkidle")
            for label, dest in [(r"Sou médico / Clínica", "https://paxmed.com.br/login"), (r"Sou colaborador", "https://paxmed.com.br/login?perfil=colaborador")]:
                links = page.get_by_role("link", name=re.compile(label.replace("/", r"\/"), re.I))
                assert await links.count() == 2, f"Missing access position: {label}, {width}"
                for link in await links.all():
                    assert await link.is_visible(), f"Hidden access: {label}, {width}"
                    assert await link.get_attribute("href") == dest, (
                        f"Wrong destination: {label}, {width}"
                    )
            await page.close()
        await browser.close()
        print("Both access destinations verified in header and hero at all three widths.")


asyncio.run(main())