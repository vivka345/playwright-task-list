const { test, expect } = require('@playwright/test');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

test('adds a task to the list', async ({ page }) => {
  const pageUrl = pathToFileURL(join(__dirname, 'index.html')).href;
  await page.goto(pageUrl);

  await page.getByLabel('New task').fill('Read the test report');
  await page.getByRole('button', { name: 'Add task' }).click();

  await expect(page.getByRole('listitem')).toHaveText('Read the test report');
});

test('does not add an empty task', async ({ page }) => {
  const pageUrl = pathToFileURL(join(__dirname, 'index.html')).href;
  await page.goto(pageUrl);

  await page.getByRole('button', { name: 'Add task' }).click();

  await expect(page.getByRole('listitem')).toHaveCount(0);
});