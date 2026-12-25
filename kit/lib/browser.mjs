// The browser the kit reads websites with, and the only way it opens a page: by the rules in polite.mjs.
import { existsSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { UA, certificateNotChecked, pace, refusal, restart, robotsOk } from './polite.mjs'

const CANDIDATES = ['/opt/pw-browsers/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']
const PHONE = { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browserPath = () => process.env.CHROME || (existsSync(chromium.executablePath()) ? undefined : CANDIDATES.find(existsSync))
export const hasBrowser = () => !!browserPath() || existsSync(chromium.executablePath())

/** Launches headless Chromium: CHROME=/path wins, then Playwright's own if it is installed, then a Chromium or Chrome found on the computer. */
export function launchBrowser(options = {}) {
  if (!hasBrowser()) throw new Error('No browser was found. npm run setup adds one.')
  const executablePath = browserPath()
  return chromium.launch({ ...(executablePath ? { executablePath } : {}), ...options })
}

/** A visitor with the kit's plain name. `phone` gives a phone's screen and touch. */
export const newVisitor = (browser, { phone, ...options } = {}) => browser.newContext({ userAgent: UA, ...(phone ? PHONE : {}), ...options })

/** Opens an address in `page`: robots.txt asked first and again after a redirect, and the pause kept. Throws an error with .robots = true when it is not allowed. */
export async function openPage(page, url, { waitUntil = 'load', timeout = 45000 } = {}) {
  if (!(await robotsOk(url))) throw refusal(url)
  const response = await pace(url, () => page.goto(url, { waitUntil, timeout }))
  const at = page.url() // another host after a redirect
  if (/^https?:/.test(at)) { restart(at); if (!(await robotsOk(at))) throw refusal(at) }
  return response
}

/** Waits until the page has stopped asking for files, ten seconds at most: some pages never stop. */
export async function quiet(page) {
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {})
  await sleep(800)
}

/** The size of a saved picture: a 1280-wide page at half size, at most 3200 page pixels tall. */
const PICTURE = { width: 1280, height: 900, tallest: 3200, scale: 0.5, quality: 60 }
/** Everything drawn that is not text: a page's own photos can show private people, pupils among them. */
const PICTURES = 'img,picture,video,canvas,iframe,embed,object,svg image{visibility:hidden!important} *,*::before,*::after{background-image:none!important}'

/** A visitor for saving a copy of `url`: no pictures are fetched, and a host whose certificate is not checked gets a visitor that can open nothing else. */
export async function newCopyVisitor(browser, url, { sameHostOnly = false } = {}) {
  const lenient = certificateNotChecked(url), bare = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return '' } }
  const visitor = await newVisitor(browser, { viewport: { width: PICTURE.width, height: PICTURE.height }, deviceScaleFactor: PICTURE.scale, ignoreHTTPSErrors: lenient })
  await visitor.route('**/*', (route) => {
    const request = route.request()
    const refused = ['image', 'media'].includes(request.resourceType()) || (lenient && !certificateNotChecked(request.url())) || (sameHostOnly && bare(request.url()) !== bare(url))
    return refused ? route.abort() : route.continue()
  })
  return visitor
}
/** Hides what newCopyVisitor cannot refuse: pictures drawn without a request. */
export const hidePictures = (page) => page.addStyleTag({ content: PICTURES })
/** Hides a clock that shows the time of the visit (the procurement portal has one): the hour would show when you work. Returns how many were hidden. */
export const hideClocks = (page) =>
  page.evaluate(() => {
    let n = 0
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) if (/\b\d{1,2}:\d{2}:\d{2}\b/.test(w.currentNode.nodeValue)) { w.currentNode.parentElement.style.setProperty('visibility', 'hidden', 'important'); n++ }
    return n
  })
/** Saves the page as a WebP picture. Returns its size in bytes. */
export async function savePicture(page, file) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  // the window is made as tall as the part to keep: asking for a region beyond the window stalls on some pages
  const tall = Math.min(Math.max(height, PICTURE.height), PICTURE.tallest)
  await page.setViewportSize({ width: PICTURE.width, height: tall })
  await sleep(800)
  const browser = await page.context().newCDPSession(page) // Playwright itself does not write WebP
  const clip = { x: 0, y: 0, width: PICTURE.width, height: tall, scale: PICTURE.scale } // half size is asked for here: the visitor's own scale is not used
  const { data } = await browser.send('Page.captureScreenshot', { format: 'webp', quality: PICTURE.quality, clip })
  const picture = Buffer.from(data, 'base64')
  writeFileSync(file, picture)
  return picture.length
}
