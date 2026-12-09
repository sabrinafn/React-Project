import { Builder, By, until } from 'selenium-webdriver'
import chrome from 'selenium-webdriver/chrome.js'
import { createServer } from 'vite'
import { test } from 'vitest'

test('increments the counter in the browser', async () => {
  const server = await createServer({
    server: { host: '127.0.0.1', port: 0 },
  })

  try {
    await server.listen()
    const url = server.resolvedUrls?.local[0]
    if (!url) {
      throw new Error('Vite did not provide a local URL for the functional test')
    }

    const options = new chrome.Options()
    options.addArguments('--headless=new')

    const service = new chrome.ServiceBuilder()
      .enableVerboseLogging()
      .enableChromeLogging()
      .loggingTo('chromedriver.log')

    const driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .setChromeService(service)
      .build()

    try {
      await driver.get(url)
      const counter = await driver.wait(
        until.elementLocated(By.css('button')),
        10_000,
      )
      await driver.wait(until.elementTextIs(counter, 'Count is 0'), 10_000)

      await counter.click()

      await driver.wait(until.elementTextIs(counter, 'Count is 1'), 10_000)
    } finally {
      await driver.quit()
    }
  } finally {
    await server.close()
  }
}, 60_000)
