import { test, expect, devices } from '@playwright/test'
import { setupLocalBoard, drawRectangle, drawPencilStroke, getDraftComponents } from './helpers/index.js'

const { defaultBrowserType: _b, ...iphone } = devices['iPhone 13']
test.use(iphone)

const SHOTS = '/private/tmp/claude-501/s/220930719330'
const types = async (page) => Object.values((await getDraftComponents(page)) ?? {}).map((r) => r.componentType).sort().join(',') || '(none)'
const delBtn = (page) => page.locator('[aria-label="Delete selection"]')

async function pointer(page) {
    const p = await page.$('[aria-label="Pointer"]') ?? await page.$('[aria-label="Select"]')
    if (p) await p.click()
}

test('single shape: tap select, tap delete', async ({ page }) => {
    await setupLocalBoard(page)
    await drawRectangle(page, { startX: 100, startY: 200, endX: 200, endY: 280 })
    await drawRectangle(page, { startX: 240, startY: 420, endX: 320, endY: 480 })
    await page.waitForTimeout(700)
    await pointer(page)
    await page.mouse.click(150, 240)
    await page.waitForTimeout(400)
    console.log(`[single] button visible=${await delBtn(page).isVisible()}`)
    await page.screenshot({ path: `${SHOTS}/m-single-selected.png` })
    await delBtn(page).tap()
    await page.waitForTimeout(900)
    console.log(`[single] after: onScreen=${await page.locator('[data-component-id]').count()} draft=${await types(page)} button visible=${await delBtn(page).isVisible()}`)
})

test('group: marquee, tap delete', async ({ page }) => {
    await setupLocalBoard(page)
    await drawRectangle(page, { startX: 80, startY: 200, endX: 160, endY: 260 })
    await drawRectangle(page, { startX: 200, startY: 200, endX: 280, endY: 260 })
    await drawRectangle(page, { startX: 240, startY: 480, endX: 320, endY: 540 })
    await page.waitForTimeout(700)
    await pointer(page)
    await page.mouse.move(50, 170); await page.mouse.down()
    await page.mouse.move(310, 300, { steps: 10 }); await page.mouse.up()
    await page.waitForTimeout(500)
    console.log(`[group] group formed=${(await page.$$('[data-label="groupobject_coord"]')).length} button visible=${await delBtn(page).isVisible()}`)
    await page.screenshot({ path: `${SHOTS}/m-group-selected.png` })
    await delBtn(page).tap()
    await page.waitForTimeout(900)
    console.log(`[group] after: onScreen=${await page.locator('[data-component-id]').count()} draft=${await types(page)}`)
})

test('pencil: no delete button', async ({ page }) => {
    await setupLocalBoard(page)
    await drawPencilStroke(page, { startX: 100, startY: 300, endX: 250, endY: 330 })
    await page.waitForTimeout(700)
    await pointer(page)
    await page.mouse.click(175, 315)
    await page.waitForTimeout(400)
    console.log(`[pencil] button visible=${await delBtn(page).isVisible()}`)
})
