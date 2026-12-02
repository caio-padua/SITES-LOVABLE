"""Contrast preference round-trip against the running preview."""
import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        try:
            page = await browser.new_page()
            await page.goto("http://localhost:8080", wait_until="networkidle")
            toggle = page.locator(".paxmed-display-control").first
            assert await toggle.get_attribute("aria-pressed") == "false"
            await toggle.click()
            assert await toggle.get_attribute("aria-pressed") == "true"
            assert await page.evaluate("localStorage.getItem('parxis-contrast')") == "light"
            await page.reload(wait_until="networkidle")
            assert await toggle.get_attribute("aria-pressed") == "true"
            await toggle.click()
            assert await toggle.get_attribute("aria-pressed") == "false"
            assert await page.evaluate("localStorage.getItem('parxis-contrast')") == "normal"
            selectors = page.locator(".parxis-video-dot")
            await selectors.nth(1).click()
            await page.wait_for_timeout(600)
            assert await selectors.nth(1).get_attribute("aria-pressed") == "true"
            assert await selectors.nth(0).get_attribute("aria-pressed") == "false"
            await selectors.nth(2).click()
            await page.wait_for_timeout(600)
            assert await selectors.nth(2).get_attribute("aria-pressed") == "true"
            assert await selectors.nth(1).get_attribute("aria-pressed") == "false"
            print("CONTRAST_OK: alternância e preferência preservadas")
        finally:
            await browser.close()


asyncio.run(main())